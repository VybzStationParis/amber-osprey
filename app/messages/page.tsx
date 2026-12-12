"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DemoNotice, PlatformShell } from "@/components/platform";

const conversations = [
  { initials: "NH", name: "Naya K.", note: "Tu seras là vendredi ?", time: "12:42", color: "#8d4c37", role: "DJ · Afro / Amapiano", profile: "/artists/naya-k", message: "Tu seras là vendredi ? La programmation est super cette semaine.", reply: "Oui, on se retrouve là-bas !", event: "Nuits Tropicales", eventHref: "/events/nuits-tropicales" },
  { initials: "CH", name: "Collectif Horizon", note: "Merci pour le partage !", time: "Hier", color: "#55736c", role: "Collectif · Paris", profile: "/organizers/collectif-horizon", message: "Merci pour le partage ! On prépare une nouvelle date pour le mois prochain.", reply: "Avec plaisir, tenez-moi au courant.", event: "Nouvelle date à venir", eventHref: "/explorer" },
  { initials: "S8", name: "Studio N°8", note: "Nouvel épisode disponible", time: "Mar.", color: "#745f91", role: "Studio · Média musical", profile: "/media", message: "Nouvel épisode disponible. On aimerait beaucoup avoir ton avis.", reply: "Je vais l'écouter ce soir, merci !", event: "VYBZ Media", eventHref: "/media" },
];

export default function MessagesPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(conversations[0]);
  const filtered = useMemo(() => conversations.filter((person) => `${person.name} ${person.note}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return <PlatformShell active="Messages" eyebrow="VYBZ NETWORK · ÉCHANGES" title="Les conversations comptent." lede="Les rencontres, les idées et les collaborations continuent ici.">
    <DemoNotice>Écran de présentation · les conversations ne sont pas connectées à un service de messagerie.</DemoNotice>
    <section className="messages-frame">
      <aside className="messages-list"><div className="messages-list-head"><span className="platform-kicker">MESSAGES</span><strong>{String(filtered.length).padStart(2, "0")}</strong></div>
        <label className="messages-search">⌕ <input aria-label="Rechercher une conversation" placeholder="Rechercher une conversation" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        {filtered.map((person, index) => <button type="button" className={`conversation-row ${selected.name === person.name ? "conversation-active" : ""}`} key={person.name} onClick={() => setSelected(person)}><i style={{ background: person.color }}>{person.initials}</i><span><b>{person.name}</b><small>{person.note}</small></span><time>{person.time}</time>{index === 0 && <em />}</button>)}
        {!filtered.length && <p className="conversation-empty">Aucune conversation ne correspond à cette recherche.</p>}
      </aside>
      <article className="message-thread"><div className="thread-header"><i style={{ background: selected.color }}>{selected.initials}</i><span><b>{selected.name}</b><small>{selected.role}</small></span><Link href={selected.profile}>VOIR LE PROFIL ↗</Link></div>
        <div className="thread-date">AUJOURD&apos;HUI · {selected.time.toUpperCase()}</div><div className="message-bubble received">{selected.message}</div><div className="message-event-share"><span className="platform-kicker">CONTENU PARTAGÉ</span><strong>{selected.event}</strong><small>À DÉCOUVRIR SUR VYBZ</small><Link href={selected.eventHref}>VOIR LE CONTENU ↗</Link></div><div className="message-bubble sent">{selected.reply}</div>
        <div className="message-composer"><span>Les messages seront activés avec les comptes VYBZ.</span><button type="button" disabled aria-label="Envoyer un message">↑</button></div>
      </article>
    </section>
  </PlatformShell>;
}
