import Link from "next/link";
import { DemoNotice, FeatureImage, PlatformShell } from "@/components/platform";

export default function ProfilePage() {
  return <PlatformShell active="" eyebrow="TON ESPACE · PROFIL" title="Ta scène commence ici." lede="Un profil pour suivre les événements, les créateurs et les univers qui te ressemblent.">
    <DemoNotice>Profil local de démonstration · connecte-toi au réseau VYBZ pour gérer tes informations.</DemoNotice>
    <section className="profile-cover"><FeatureImage src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=88" alt="Scène de concert" label="MEMBRE VYBZ · PARIS"/><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=88" alt="Portrait de profil de démonstration"/><span className="profile-verified">MEMBRE</span></section>
    <section className="profile-intro"><div><span className="platform-kicker">MEMBRE VYBZ · PARIS, FRANCE</span><h2>Ton profil<i>.</i></h2><p>Retrouve tes univers, tes événements enregistrés et les conversations qui continuent après la nuit.</p><div className="event-tags"><span>0 ÉVÉNEMENTS</span><span>0 COMMUNAUTÉS</span><span>0 PUBLICATIONS</span></div></div><Link className="profile-follow-link" href="/communities">DÉCOUVRIR VYBZ ↗</Link></section>
    <section className="profile-work"><div className="platform-section-heading"><div><span className="platform-kicker">TON PROCHAIN PAS</span><h2>Entre dans la scène.</h2></div></div><div className="artist-work-grid"><Link href="/communities"><FeatureImage src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85" alt="Scène et public" label="COMMUNAUTÉS"/><strong>Trouve ton univers</strong><small>REJOINDRE UNE SCÈNE ↗</small></Link><Link href="/explorer"><FeatureImage src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85" alt="Événement live" label="ÉVÉNEMENTS"/><strong>La prochaine sortie</strong><small>EXPLORER ↗</small></Link></div></section>
  </PlatformShell>;
}
