"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDownUp, ArrowRight, Clock3, Eye, FileText, Plus, Sparkles } from "lucide-react";

const vlogs = [
  { title: "A slower kind of morning", excerpt: "A few small rituals that made the start of my day feel like mine again.", date: "Today", read: "4 min read", views: "248", tag: "LIFE", color: "peach", initials: "AM" },
  { title: "Notes from the coast", excerpt: "Salt in the air, nowhere to be, and a camera roll full of little things.", date: "Jun 18", read: "6 min read", views: "186", tag: "TRAVEL", color: "blue", initials: "AM" },
  { title: "What I’m making lately", excerpt: "A small check-in on the projects, playlists, and ideas taking up space.", date: "Jun 14", read: "3 min read", views: "93", tag: "CREATIVE", color: "lavender", initials: "AM" },
];

export default function Home() {
  const [sort, setSort] = useState("newest");
  const orderedVlogs = [...vlogs].sort((a, b) => sort === "oldest" ? vlogs.indexOf(b) - vlogs.indexOf(a) : sort === "popular" ? Number(b.views) - Number(a.views) : vlogs.indexOf(a) - vlogs.indexOf(b));
  return <main className="page-shell">
    <section className="welcome-row">
      <div><p className="eyebrow">YOUR SPACE</p><h1>Good morning, Alex <span>✳</span></h1><p className="subheading">A little place to collect your thoughts and share your days.</p></div>
      <Link className="button button-primary" href="/write"><Plus size={17} /> New vlog</Link>
    </section>

    <section className="summary-grid" aria-label="Your vlog summary">
      <article className="summary-card summary-highlight"><div className="summary-icon"><FileText size={18}/></div><p className="summary-label">Published vlogs</p><div className="summary-number">12 <span>+2 this month</span></div><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
      <article className="summary-card"><div className="summary-icon"><Eye size={18}/></div><p className="summary-label">Total reads</p><div className="summary-number">2,481 <span className="positive">↗ 18%</span></div><p className="summary-foot">Compared to last month</p></article>
      <article className="summary-card"><div className="summary-icon"><Clock3 size={18}/></div><p className="summary-label">Drafts waiting</p><div className="summary-number">3 <span>pick up where you left off</span></div><Link className="text-link" href="/write">Open drafts <ArrowRight size={14}/></Link></article>
    </section>

    <section className="section-heading"><div><p className="eyebrow">YOUR JOURNAL</p><h2>Your vlogs</h2><p className="section-copy">Your latest stories, all in one place.</p></div><label className="sort-control"><ArrowDownUp size={15}/><select aria-label="Sort your vlogs" value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="popular">Most read</option></select></label></section>
    <section className="vlog-list">{orderedVlogs.map((vlog, i) => <article className="vlog-row" key={vlog.title}><div className={`vlog-art ${vlog.color}`}><span>{i === 0 ? "☼" : i === 1 ? "〰" : "✳"}</span></div><div className="vlog-info"><div className="vlog-meta"><span className="tag">{vlog.tag}</span><span>{vlog.date}</span><span className="meta-dot">·</span><span>{vlog.read}</span></div><h3>{vlog.title}</h3><p>{vlog.excerpt}</p></div><div className="vlog-stats"><span><Eye size={15}/>{vlog.views}</span><button aria-label={`More options for ${vlog.title}`} className="more-button">···</button></div></article>)}</section>
    <div className="list-footer"><span>Showing 3 of 12 vlogs</span><Link href="/explore">View all your vlogs <ArrowRight size={15}/></Link></div>
    <section className="quiet-cta"><div className="cta-spark"><Sparkles size={19}/></div><div><h3>Have something on your mind?</h3><p>It doesn’t have to be perfect to be worth sharing.</p></div><Link className="button button-dark" href="/write">Start writing <ArrowRight size={15}/></Link></section>
  </main>;
}
