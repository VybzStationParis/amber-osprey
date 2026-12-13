"use client";

import { useEffect, useRef, useState } from "react";

type GoogleLocation = { lat(): number; lng(): number };
type GoogleAddressComponent = { types: string[]; long_name: string };
type GoogleGeocodeResult = { formatted_address: string; geometry: { location: GoogleLocation }; address_components?: GoogleAddressComponent[] };
type GoogleGeocoder = { geocode(request: { address: string; componentRestrictions: { country: string } }, callback: (results: GoogleGeocodeResult[] | null, status: string) => void): void };
type GoogleMap = { panTo(location: GoogleLocation | { lat: number; lng: number }): void; setZoom(zoom: number): void; setMapTypeId(type: string): void };
type GoogleMarker = { setMap(map: GoogleMap | null): void; addListener(event: string, callback: () => void): void };
type GoogleInfoWindow = { open(options: { map: GoogleMap | null; anchor: GoogleMarker }): void };
type GoogleMapsApi = { maps: { Map: new (element: HTMLElement, options: Record<string, unknown>) => GoogleMap; Geocoder: new () => GoogleGeocoder; Marker: new (options: Record<string, unknown>) => GoogleMarker; InfoWindow: new (options: { content: string }) => GoogleInfoWindow; SymbolPath: { CIRCLE: string } } };
declare global { interface Window { google?: GoogleMapsApi } }
type Party = { id:string; title:string; address:string; district:string; genre:string; date:string; lat:number; lng:number };

const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
const SEED: Party[] = [
  {id:"seed-1",title:"Kompa session",address:"Cabaret Sauvage, Paris",district:"19e arrondissement",genre:"Kompa",date:"À confirmer",lat:48.8974,lng:2.3867},
  {id:"seed-2",title:"Dancehall night",address:"La Bellevilloise, Paris",district:"20e arrondissement",genre:"Dancehall",date:"À confirmer",lat:48.8697,lng:2.3848},
  {id:"seed-3",title:"Afro vibes",address:"Dock B, Pantin",district:"Pantin",genre:"Afro",date:"À confirmer",lat:48.8975,lng:2.4094}
];

export default function LiveMap(){
 const mapEl=useRef<HTMLDivElement>(null), map=useRef<GoogleMap | null>(null), geocoder=useRef<GoogleGeocoder | null>(null), markers=useRef<GoogleMarker[]>([]);
 const [ready,setReady]=useState(false),[error,setError]=useState(KEY ? "" : "La carte satellite Google attend la clé API du projet."),[satellite,setSatellite]=useState(true);
 const [search,setSearch]=useState(""),[title,setTitle]=useState(""),[address,setAddress]=useState(""),[genre,setGenre]=useState("Dancehall"),[date,setDate]=useState("");
 const [district,setDistrict]=useState(""),[parties,setParties]=useState<Party[]>(SEED),[notice,setNotice]=useState("");

 useEffect(()=>{try{const saved=localStorage.getItem("vybz-map-parties");if(saved)setParties([...SEED,...JSON.parse(saved)])}catch{}},[]); // eslint-disable-line react-hooks/set-state-in-effect
 useEffect(()=>{
  if(!KEY)return
  let cancelled=false;
  const start=()=>{
   if(cancelled||!window.google||!mapEl.current)return;
   map.current=new window.google.maps.Map(mapEl.current,{center:{lat:48.8566,lng:2.3522},zoom:12,mapTypeId:"hybrid",mapTypeControl:false,streetViewControl:false,fullscreenControl:true,styles:[{featureType:"poi",elementType:"labels.text.fill",stylers:[{color:"#ffb18e"}]}]});
   geocoder.current=new window.google.maps.Geocoder();setReady(true);
  };
  if(window.google?.maps){start()}else{
   const existing=document.querySelector<HTMLScriptElement>('script[data-vybz-google="true"]');
   if(existing){existing.addEventListener("load",start);existing.addEventListener("error",()=>setError("Impossible de charger Google Maps."))}
   else{const script=document.createElement("script");script.dataset.vybzGoogle="true";script.src="https://maps.googleapis.com/maps/api/js?key="+encodeURIComponent(KEY)+"&v=weekly";script.async=true;script.onload=start;script.onerror=()=>setError("Google Maps n'a pas pu être chargé. Vérifie la clé API et les API activées.");document.head.appendChild(script)}
  }
  return()=>{cancelled=true};
 },[]);
 useEffect(()=>{
  if(!ready||!map.current||!window.google)return;
  const google = window.google;
  markers.current.forEach(m=>m.setMap(null));markers.current=[];
  parties.forEach(p=>{
   const marker=new google.maps.Marker({map:map.current,position:{lat:p.lat,lng:p.lng},title:p.title,icon:{path:google.maps.SymbolPath.CIRCLE,scale:9,fillColor:"#ff571f",fillOpacity:1,strokeColor:"#fff1e8",strokeWeight:2}});
   const info=new google.maps.InfoWindow({content:`<div style="font:13px Arial;color:#17100d;min-width:170px"><b>${p.title.replace(/</g,"&lt;")}</b><br/>${p.genre} · ${p.district}<br/><small>${p.address.replace(/</g,"&lt;")}</small></div>`});
   marker.addListener("click",()=>info.open({map:map.current,anchor:marker}));markers.current.push(marker);
  });
 },[ready,parties]);
 const locate=(value:string,forParty=false)=>{
  if(!geocoder.current||!value.trim())return;
  geocoder.current.geocode({address:value,componentRestrictions:{country:"FR"}},(results:GoogleGeocodeResult[] | null,status:string)=>{
   if(status!=="OK"||!results?.[0]){setNotice("Lieu introuvable. Essaie une adresse plus précise.");return}
   const result=results[0],loc=result.geometry.location,components=result.address_components??[];
   const postal=components.find((component:GoogleAddressComponent)=>component.types.includes("postal_code"))?.long_name??"";
   const sub=components.find((component:GoogleAddressComponent)=>component.types.includes("sublocality_level_1")||component.types.includes("locality"))?.long_name??"";
   const arr=postal.match(/^750(\d\d)$/);
   const area=arr?arr[1]+"e arrondissement":sub||"Île-de-France";
   if(forParty){setAddress(result.formatted_address);setDistrict(area);setNotice("Lieu reconnu : "+area+". Les coordonnées sont prêtes.");}
   else{map.current?.panTo(loc);map.current?.setZoom(16);setNotice("Carte centrée sur "+result.formatted_address)}
  });
 };
 const createParty=(e:React.FormEvent)=>{
  e.preventDefault();if(!title.trim()||!address.trim()||!geocoder.current)return;
  geocoder.current.geocode({address,componentRestrictions:{country:"FR"}},(results:GoogleGeocodeResult[] | null,status:string)=>{
   if(status!=="OK"||!results?.[0]){setNotice("Adresse non reconnue. Corrige le lieu avant de publier.");return}
   const result=results[0],loc=result.geometry.location,components=result.address_components??[];
   const postal=components.find((component:GoogleAddressComponent)=>component.types.includes("postal_code"))?.long_name??"";
   const sub=components.find((component:GoogleAddressComponent)=>component.types.includes("sublocality_level_1")||component.types.includes("locality"))?.long_name??"";
   const arr=postal.match(/^750(\d\d)$/),area=arr?arr[1]+"e arrondissement":sub||"Île-de-France";
   const p:Party={id:Date.now().toString(),title:title.trim(),address:result.formatted_address,district:area,genre,date,lat:loc.lat(),lng:loc.lng()};
   const next=[...parties,p];setParties(next);
   try{localStorage.setItem("vybz-map-parties",JSON.stringify(next.filter(x=>!x.id.startsWith("seed-"))))}catch{}
   map.current?.panTo(loc);map.current?.setZoom(16);setDistrict(area);setNotice("Soirée ajoutée sur la carte dans "+area+".");setTitle("");setAddress("");setDate("");
  });
 };
 return <div className="live-map-shell">
  <div className="live-map-toolbar"><div><span className="live-map-kicker">VYBZ / MAP LIVE</span><h1>LA VILLE<br/><em>EN VYBZ.</em></h1><p>REPÈRE LES SOIRÉES. TROUVE TON SPOT. AJOUTE TON ÉVÉNEMENT.</p></div><div className="map-search-box"><label>RECHERCHER UN LIEU OU UNE ADRESSE</label><div><input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&locate(search)} placeholder="Ex. La Bellevilloise, Paris"/><button onClick={()=>locate(search)}>LOCALISER ↗</button></div><small>La carte se centre sur le lieu trouvé par Google.</small></div></div>
  <div className="map-view-tools"><span><i/> {ready?"GOOGLE MAPS · SATELLITE":"CARTE EN CONFIGURATION"}</span><button className={satellite?"active":""} onClick={()=>{setSatellite(!satellite);if(map.current)map.current.setMapTypeId(satellite?"roadmap":"hybrid")}}>◈ {satellite?"SATELLITE":"PLAN"}</button><button onClick={()=>{map.current?.panTo({lat:48.8566,lng:2.3522});map.current?.setZoom(12)}}>⌖ PARIS</button><span className="map-party-count">{parties.length} SPOTS SUR LA CARTE</span></div>
  <div className="real-map-frame"><div ref={mapEl} className="google-map-canvas"/>{!KEY&&<div className="map-key-overlay"><b>GOOGLE MAPS SATELLITE</b><p>Ajoute ta clé Google Maps pour activer la vraie carte satellite, le zoom et la recherche d'adresses.</p><code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...</code><a href="https://developers.google.com/maps/documentation/javascript/get-api-key" target="_blank" rel="noreferrer">OBTENIR UNE CLÉ GOOGLE MAPS ↗</a></div>}{KEY&&!ready&&<div className="map-loading">{error||"Chargement de la carte Google…"}</div>}</div>
  <div className="map-bottom-grid"><section className="map-create-panel"><span className="live-map-kicker">VYBZ COMMUNITY / ORGANISATEURS</span><h2>AJOUTE TA<br/><em>SOIRÉE.</em></h2><p>Entre le nom du lieu ou son adresse. Google retrouve ses coordonnées et l'arrondissement automatiquement.</p>
   <form onSubmit={createParty}><label>NOM DE LA SOIRÉE<input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ex. Bouyon Takeover"/></label><label>LIEU / ADRESSE<input required value={address} onChange={e=>setAddress(e.target.value)} onBlur={()=>address.trim()&&locate(address,true)} placeholder="Ex. La Bellevilloise, 19-21 rue Boyer, Paris"/></label><div className="map-detected-area"><span>ARRONDISSEMENT DÉTECTÉ</span><b>{district||"Sera détecté automatiquement"}</b></div><div className="map-form-pair"><label>UNIVERS<select value={genre} onChange={e=>setGenre(e.target.value)}>{["Dancehall","Amapiano","Kompa","Bouyon","Soca","Zouk","Afro","Gqom","Rap / Hip-hop","R&B","Autre"].map(g=><option key={g}>{g}</option>)}</select></label><label>DATE<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label></div><button className="map-submit" type="submit" disabled={!ready}>AJOUTER À LA CARTE <span>↗</span></button></form>
   {notice&&<p className="map-notice" role="status">{notice}</p>}<small className="map-local-note">Prototype : les soirées ajoutées sont enregistrées dans ce navigateur uniquement. La publication partagée entre utilisateurs nécessitera la base de données VYBZ et un compte organisateur.</small>
  </section><section className="map-events-panel"><div className="map-events-head"><div><span className="live-map-kicker">AUTOUR DE PARIS</span><h2>SPOTS <em>REPÉRÉS.</em></h2></div><b>{parties.length.toString().padStart(2,"0")}</b></div>{parties.map(p=><button className="map-event-item" key={p.id} onClick={()=>{map.current?.panTo({lat:p.lat,lng:p.lng});map.current?.setZoom(16)}}><span className="map-event-pin">↗</span><span><b>{p.title}</b><small>{p.genre} · {p.district}</small><small>{p.address}</small></span><i>⌖</i></button>)}</section></div>
 </div>;
}
