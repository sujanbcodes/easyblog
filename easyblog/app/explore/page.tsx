"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bookmark, Eye, Heart, Search } from "lucide-react";

const stories = [
  { title: "The art of doing nothing", excerpt: "Somewhere along the way, rest became something we had to earn. I’m trying to remember it can just be part of the day.", author: "Maya Chen", initials: "MC", category: "LIFE", time: "5 min read", reads: "1.2k", art: "art-sky", symbol: "☁" },
  { title: "A tiny guide to noticing", excerpt: "A walk without a destination. The light changing on a wall. The ordinary things that make a place feel like home.", author: "Theo Park", initials: "TP", category: "JOURNAL", time: "4 min read", reads: "864", art: "art-leaf", symbol: "✳" },
  { title: "Postcards from the in-between", excerpt: "A month of train windows, borrowed kitchens, and learning to be okay with not having a plan.", author: "Nina Patel", initials: "NP", category: "TRAVEL", time: "7 min read", reads: "732", art: "art-sunset", symbol: "◒" },
  { title: "What I keep on my desk", excerpt: "A few useful things, a few sentimental things, and a small attempt to make the everyday feel intentional.", author: "Sam Rivera", initials: "SR", category: "CREATIVE", time: "3 min read", reads: "598", art: "art-lilac", symbol: "✦" },
];

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const visibleStories = stories.filter((story) => `${story.title} ${story.excerpt} ${story.author} ${story.category}`.toLowerCase().includes(query.toLowerCase()));
  return <main className="page-shell explore-shell">
    <section className="explore-intro"><div><p className="eyebrow">A COMMUNITY OF EVERYDAY STORIES</p><h1>Find a story<br/>to settle into<span className="period">.</span></h1><p className="subheading">Good ideas, little moments, and lives in progress — told by people like you.</p></div><div className="explore-doodle" aria-hidden="true">✳</div></section>
    <div className="explore-toolbar"><div className="tabs"><a className="tab active" href="#all">All vlogs</a><a className="tab" href="#popular">Popular</a></div><label className="search-box"><Search size={16}/><input placeholder="Find a story..." aria-label="Find a story" value={query} onChange={(event) => setQuery(event.target.value)}/></label></div>
    <section className="explore-feature" id="popular"><div className="feature-art"><span>☼</span><small>THE SUNDAY READ</small></div><div className="feature-copy"><span className="tag">POPULAR THIS WEEK</span><h2>Maybe the good stuff is already happening</h2><p>A reminder to look closer at the day you’re already living. A story about small joys, slow mornings, and letting enough be enough.</p><div className="author-line"><span className="author-avatar">JL</span><div><strong>Jamie Lee</strong><small>Yesterday · 6 min read</small></div><span className="feature-reads"><Eye size={15}/> 2.4k reads</span></div><Link href="#stories" className="feature-link">Read the story <ArrowRight size={15}/></Link></div></section>
    <section className="section-heading explore-heading" id="all"><div><p className="eyebrow">FRESH FROM THE COMMUNITY</p><h2>Stories worth your time</h2></div><button className="sort-control sort-button">Newest <span>⌄</span></button></section>
    <section className="explore-grid" id="stories">{visibleStories.map((story) => <article className="story-card" key={story.title}><div className={`story-art ${story.art}`}><span>{story.symbol}</span><button className="save-button" aria-label={`Save ${story.title}`}><Bookmark size={16}/></button></div><div className="story-body"><div className="vlog-meta"><span className="tag">{story.category}</span><span>{story.time}</span></div><h3>{story.title}</h3><p>{story.excerpt}</p><div className="story-byline"><span className="author-avatar">{story.initials}</span><span>by <strong>{story.author}</strong></span><span className="story-read-count"><Eye size={14}/>{story.reads}</span><Heart size={15}/></div></div></article>)}</section>
    <div className="browse-more"><span>You’re all caught up for now.</span><Link href="#all">Back to top <ArrowRight size={15}/></Link></div>
  </main>;
}
