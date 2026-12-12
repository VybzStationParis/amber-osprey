import Link from "next/link";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

const roles = [
  { title: "Artistes & DJ", text: "Présente ton univers, tes dates et tes créations.", href: "/artists/naya-k", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85", index: "01" },
  { title: "Organisateurs", text: "Fais connaître tes événements et ton collectif.", href: "/organizers/collectif-horizon", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=85", index: "02" },
  { title: "Lieux & espaces", text: "Mets en lumière un lieu et les scènes qui s'y retrouvent.", href: "/explorer", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85", index: "03" },
];

export default function ProfessionalsPage() {
  return <PlatformShell active="" eyebrow="VYBZ NETWORK · ESPACE PROFESSIONNEL" title="La scène mérite d'être vue." lede="Un espace pour les artistes, collectifs, organisateurs, médias et lieux qui font vivre la culture.">
    <DemoNotice>Présentation du réseau professionnel · inscription et publication ne sont pas encore connectées.</DemoNotice>
    <section className="professional-hero"><FeatureImage src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1800&q=88" alt="Artistes et public dans une salle" label="VYBZ NETWORK · PARIS"/><div><span className="platform-kicker">BUILD WITH THE SCENE</span><h2>Ta scène.<br /><em>Ta voix.</em><br />Ton réseau.</h2><p>Relie ton profil aux événements, aux artistes et aux communautés qui comptent pour toi.</p></div></section>
    <section className="professional-roles">{roles.map((role) => <Link className="professional-role" href={role.href} key={role.title}><span>{role.index} / VYBZ PRO</span><FeatureImage src={role.image} alt={role.title}/><h3>{role.title}<i>↗</i></h3><p>{role.text}</p></Link>)}</section>
    <section className="professional-cta"><span className="platform-kicker">FAIS PARTIE DU MOUVEMENT</span><h2>Faire connaître<br />ce qui nous relie.</h2><Link href="/profile">PRÉSENTER MON PROFIL ↗</Link></section>
  </PlatformShell>;
}
