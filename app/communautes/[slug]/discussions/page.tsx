import SocialHub from "../../../components/SocialHub";

const communitySlugs = ["amapiano", "gqom", "dancehall", "soca", "bouyon", "trap-rap", "rnb", "kompa", "zouk", "afro"];

export function generateStaticParams() {
  return communitySlugs.map((slug) => ({ slug }));
}
export default async function CommunityDiscussions({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const label=slug.replaceAll("-"," ").toUpperCase();return <main className="social-page"><aside className="social-rail"><a className="logo" href="/">VYBZ<span>STATION<br/>FRANCE</span></a><nav><a href="/">⌂　Accueil</a><a href="/explorer">◉　Explorer</a><a href="/communautes">♧　Communautés</a><a className="nav-active" href={"/communautes/"+slug+"/discussions"}>◌　Discussions</a><a href="/abonnes">◎　Abonnés</a><a href="/messages">✉　Messages</a></nav><div className="rail-bottom">VYBZ / {label}</div></aside><section className="social-main"><header className="social-topbar"><a href={"/communautes/"+slug}>← RETOUR À {label}</a><span>COMMUNITY / DISCUSSIONS</span><a href="/messages">MESSAGES ↗</a></header><SocialHub mode="feed"/></section></main>}