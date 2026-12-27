"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Bold, Heading2, Italic, List, ListOrdered, Quote, Save } from "lucide-react";
import { useEffect, useState } from "react";

export default function WriteEditor() {
  const [title, setTitle] = useState("");
  const [saved, setSaved] = useState(false);
  const editor = useEditor({ extensions: [StarterKit, Placeholder.configure({ placeholder: "The first line can be anything…" })], immediatelyRender: false, content: "" });
  useEffect(() => {
    if (!editor) return;
    const draft = localStorage.getItem("daybook-draft");
    if (!draft) return;
    let parsed: { title?: string; content?: string };
    try {
      parsed = JSON.parse(draft) as { title?: string; content?: string };
    } catch {
      localStorage.removeItem("daybook-draft");
      return;
    }
    const restore = window.setTimeout(() => {
      if (parsed.title) setTitle(parsed.title);
      if (parsed.content) editor.commands.setContent(parsed.content);
    }, 0);
    return () => window.clearTimeout(restore);
  }, [editor]);
  const action = (run: () => void) => { run(); editor?.commands.focus(); };
  return <section className="editor-card"><div className="editor-top"><span className="draft-state"><i/> UNSAVED DRAFT</span><button className="save-draft" onClick={() => { localStorage.setItem("daybook-draft", JSON.stringify({ title, content: editor?.getHTML() ?? "" })); setSaved(true); }}><Save size={15}/>{saved ? "Saved" : "Save draft"}</button></div><input className="title-input" placeholder="Give your vlog a title…" value={title} onChange={(e) => { setTitle(e.target.value); setSaved(false); }}/><div className="editor-toolbar"><button aria-label="Bold" onClick={() => action(() => editor?.chain().toggleBold().run())} className={editor?.isActive("bold") ? "tool-active" : ""}><Bold size={17}/></button><button aria-label="Italic" onClick={() => action(() => editor?.chain().toggleItalic().run())} className={editor?.isActive("italic") ? "tool-active" : ""}><Italic size={17}/></button><span className="toolbar-divider"/><button aria-label="Heading" onClick={() => action(() => editor?.chain().toggleHeading({ level: 2 }).run())} className={editor?.isActive("heading", { level: 2 }) ? "tool-active" : ""}><Heading2 size={17}/></button><button aria-label="Bulleted list" onClick={() => action(() => editor?.chain().toggleBulletList().run())}><List size={17}/></button><button aria-label="Numbered list" onClick={() => action(() => editor?.chain().toggleOrderedList().run())}><ListOrdered size={17}/></button><button aria-label="Quote" onClick={() => action(() => editor?.chain().toggleBlockquote().run())}><Quote size={17}/></button></div><EditorContent editor={editor} className="rich-editor"/><div className="editor-bottom"><span>Your story is yours to tell.</span><button className="button button-primary" onClick={() => { localStorage.setItem("daybook-draft", JSON.stringify({ title, content: editor?.getHTML() ?? "" })); setSaved(true); }}>Save as draft <Save size={15}/></button></div></section>;
}
