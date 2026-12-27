"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Feather, PenLine } from "lucide-react";

export default function SiteNav() {
  const path = usePathname();
  return <header className="site-header"><div className="nav-inner"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={17}/></span><span>daybook<span className="brand-period">.</span></span></Link><nav className="main-nav" aria-label="Main navigation"><Link href="/" className={`nav-link ${path === "/" ? "nav-current" : ""}`}><PenLine size={16}/>My vlogs</Link><Link href="/explore" className={`nav-link ${path.startsWith("/explore") ? "nav-current" : ""}`}><Compass size={16}/>Explore</Link></nav><div className="nav-actions"><Link href="/write" className="button button-primary nav-write"><Feather size={15}/> Write a vlog</Link><div className="avatar" aria-label="Alex Morgan">AM</div></div></div></header>;
}
