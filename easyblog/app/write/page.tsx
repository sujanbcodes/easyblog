import Editor from "./write-editor";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function WritePage() {
  return <main className="write-shell"><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to your vlogs</Link><div className="write-heading"><p className="eyebrow">A FRESH PAGE</p><h1>Make a little room<br/>for your thoughts<span className="period">.</span></h1><p>Start anywhere. You can always come back and shape it later.</p></div><Editor/></main>;
}
