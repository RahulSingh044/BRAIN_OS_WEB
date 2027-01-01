"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BookOpen, ChevronDown, ChevronRight, Search } from "lucide-react";

export type DocumentationFile = {
  slug: string;
  filename: string;
  title: string;
  content: string;
};

type NavSection = { title: string; id: string; level: number };

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const sectionId = (docSlug: string, title: string) => `${docSlug}-${slugify(title)}`;

function sectionsFor(doc: DocumentationFile): NavSection[] {
  return doc.content.split(/\r?\n/).flatMap((line) => {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    return match ? [{ title: match[2], id: sectionId(doc.slug, match[2]), level: match[1].length }] : [];
  });
}

function linkTarget(href: string, current: DocumentationFile, docs: DocumentationFile[]) {
  const [filePart, hashPart] = href.split("#");
  if (!filePart && hashPart) return `#${current.slug}-${hashPart}`;
  const target = docs.find((doc) => doc.filename === filePart || doc.slug === filePart?.replace(/\.md$/, ""));
  if (target) return hashPart ? `#${target.slug}-${hashPart}` : `#${target.slug}`;
  return href;
}

function Inline({ text, current, docs }: { text: string; current: DocumentationFile; docs: DocumentationFile[] }) {
  const pieces = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return <>{pieces.map((piece, index) => {
    if (piece.startsWith("**") && piece.endsWith("**")) return <strong key={index} className="font-semibold text-neutral-900">{piece.slice(2, -2)}</strong>;
    if (piece.startsWith("`") && piece.endsWith("`")) return <code key={index} className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.9em] text-[#476000]">{piece.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(piece);
    if (link) return <a key={index} href={linkTarget(link[2], current, docs)} className="font-medium text-brand-olive underline decoration-[#b5cf64] underline-offset-4 hover:text-neutral-950">{link[1]}</a>;
    return <span key={index}>{piece}</span>;
  })}</>;
}

function MarkdownBody({ doc, docs }: { doc: DocumentationFile; docs: DocumentationFile[] }) {
  const lines = doc.content.replace(/^#\s+.+\r?\n/, "").split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index += 1; continue; }
    const heading = /^(#{2,3})\s+(.+)$/.exec(line);
    if (heading) {
      const id = sectionId(doc.slug, heading[2]);
      const Heading = heading[1].length === 2 ? "h2" : "h3";
      blocks.push(<Heading id={id} key={id} className={heading[1].length === 2 ? "scroll-mt-28 border-t border-neutral-200 pt-10 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl" : "scroll-mt-28 pt-6 text-lg font-semibold tracking-tight text-neutral-900"}><Inline text={heading[2]} current={doc} docs={docs} /></Heading>);
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) tableLines.push(lines[index++].trim());
      const rows = tableLines.filter((row) => !/^\|[\s|:-]+\|$/.test(row)).map((row) => row.split("|").slice(1, -1).map((cell) => cell.trim()));
      blocks.push(<div key={`table-${index}`} className="my-6 overflow-x-auto rounded-xl border border-neutral-200"><table className="w-full min-w-[480px] border-collapse text-left text-sm"><thead className="bg-neutral-100"><tr>{rows[0]?.map((cell, cellIndex) => <th key={cellIndex} className="px-4 py-3 font-semibold text-neutral-800"><Inline text={cell} current={doc} docs={docs} /></th>)}</tr></thead><tbody>{rows.slice(1).map((row, rowIndex) => <tr key={rowIndex} className="border-t border-neutral-200 even:bg-white/60">{row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 align-top leading-6 text-neutral-700"><Inline text={cell} current={doc} docs={docs} /></td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    const listMatch = /^\s*(?:[-*]\s+|\d+\.\s+)(.+)$/.exec(lines[index]);
    if (listMatch) {
      const ordered = /^\s*\d+\./.test(lines[index]);
      const items: string[] = [];
      while (index < lines.length) {
        const item = /^\s*(?:[-*]\s+|\d+\.\s+)(.+)$/.exec(lines[index]);
        if (!item || /^\s*\d+\./.test(lines[index]) !== ordered) break;
        items.push(item[1]);
        index += 1;
      }
      const List = ordered ? "ol" : "ul";
      blocks.push(<List key={`list-${index}`} className={`${ordered ? "list-decimal" : "list-disc"} my-4 space-y-2 pl-6 text-[15px] leading-7 text-neutral-700`}>{items.map((item, itemIndex) => <li key={itemIndex}><Inline text={item} current={doc} docs={docs} /></li>)}</List>);
      continue;
    }
    const paragraph: string[] = [];
    while (index < lines.length && lines[index].trim() && !/^(#{2,3})\s+/.test(lines[index]) && !lines[index].trim().startsWith("|") && !/^\s*(?:[-*]\s+|\d+\.\s+)/.test(lines[index])) paragraph.push(lines[index++].trim());
    blocks.push(<p key={`p-${index}`} className="my-4 text-[15px] leading-7 text-neutral-700"><Inline text={paragraph.join(" ")} current={doc} docs={docs} /></p>);
  }
  return <>{blocks}</>;
}

export default function DocsContent({ docs }: { docs: DocumentationFile[] }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [openDocs, setOpenDocs] = useState(() => new Set(docs.map((doc) => doc.slug)));
  const [activeId, setActiveId] = useState(docs[0]?.slug ?? "");
  const [readingProgress, setReadingProgress] = useState(0);
  const navigation = useMemo(() => docs.map((doc) => ({ doc, sections: sectionsFor(doc) })).filter(({ doc, sections }) => {
    const needle = query.trim().toLowerCase();
    return !needle || doc.title.toLowerCase().includes(needle) || sections.some((section) => section.title.toLowerCase().includes(needle));
  }), [docs, query]);

  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const content = contentRef.current;
        if (content) {
          const bounds = content.getBoundingClientRect();
          const progress = (window.innerHeight - bounds.top) / Math.max(bounds.height, 1);
          setReadingProgress(Math.max(0, Math.min(100, progress * 100)));
        }
        const headings = docs.flatMap((doc) => [
          { id: doc.slug, element: document.getElementById(doc.slug) },
          ...sectionsFor(doc).map((section) => ({ id: section.id, element: document.getElementById(section.id) })),
        ]).filter((item): item is { id: string; element: HTMLElement } => item.element instanceof HTMLElement);
        const threshold = 150;
        const current = headings.filter(({ element }) => element.getBoundingClientRect().top <= threshold).at(-1);
        if (current) setActiveId(current.id);
        else if (headings[0]) setActiveId(headings[0].id);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [docs]);

  useEffect(() => {
    const navigationElement = navigationRef.current;
    const activeLink = navigationElement?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!navigationElement || !activeLink) return;

    const navBounds = navigationElement.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();
    if (linkBounds.top < navBounds.top) {
      navigationElement.scrollTop -= navBounds.top - linkBounds.top;
    } else if (linkBounds.bottom > navBounds.bottom) {
      navigationElement.scrollTop += linkBounds.bottom - navBounds.bottom;
    }
  }, [activeId, navigation]);

  const toggleDoc = (slug: string) => setOpenDocs((current) => {
    const next = new Set(current);
    if (next.has(slug)) next.delete(slug); else next.add(slug);
    return next;
  });

  return <div ref={contentRef} className="mx-auto max-w-[1440px]">
    <div className="fixed inset-x-0 top-[68px] z-40 h-0.5 bg-neutral-950/5" role="progressbar" aria-label="Documentation reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(readingProgress)}>
      <div className="h-full bg-[#91ad35] transition-[width] duration-150" style={{ width: `${readingProgress}%` }} />
    </div>
    <div className="mb-12 max-w-3xl border-b border-neutral-200/80 pb-9">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce6b9] bg-[#f0f4e2] px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-brand-olive"><BookOpen className="h-3.5 w-3.5" /> BrainOS documentation</div>
      <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">Guides for your workspace.</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600">Setup, everyday workflows, AI configuration, privacy, and troubleshooting in one place.</p>
    </div>

    <div className="grid gap-10 lg:grid-cols-[270px_minmax(0,760px)] lg:gap-16">
      <aside className="self-start rounded-2xl border border-neutral-200/80 bg-white/75 p-3 shadow-[0_8px_30px_rgba(35,42,16,0.04)] backdrop-blur-sm lg:sticky lg:top-24">
        <div className="mb-3 flex items-center justify-between px-2 pt-1">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-neutral-500">On this page</span>
          <span className="text-[11px] tabular-nums text-neutral-400">{docs.length} guides</span>
        </div>
        <label className="relative mb-4 block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documentation" aria-label="Search documentation" className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-sm text-neutral-800 outline-none transition focus:border-[#9bb83d] focus:ring-2 focus:ring-[#d5e3a0]" />
        </label>
        <nav ref={navigationRef} aria-label="Documentation sections" className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
          {navigation.map(({ doc, sections }) => <div key={doc.slug}>
            <div className="flex items-center rounded-md hover:bg-white">
              <a href={`#${doc.slug}`} aria-current={activeId === doc.slug ? "location" : undefined} className={`min-w-0 flex-1 rounded-md px-3 py-2 text-sm font-semibold transition ${activeId === doc.slug ? "bg-[#edf2dc] text-brand-olive-strong" : "text-neutral-800 hover:text-brand-olive"}`}>{doc.title}</a>
              <button onClick={() => toggleDoc(doc.slug)} aria-label={`${openDocs.has(doc.slug) ? "Collapse" : "Expand"} ${doc.title}`} className="rounded p-2 text-neutral-500 hover:text-neutral-950">{openDocs.has(doc.slug) ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}</button>
            </div>
            {openDocs.has(doc.slug) && <div className="mb-2 ml-3 border-l border-neutral-200 pl-2">{sections.filter((section) => !query || section.title.toLowerCase().includes(query.toLowerCase()) || doc.title.toLowerCase().includes(query.toLowerCase())).map((section) => <a key={section.id} href={`#${section.id}`} aria-current={activeId === section.id ? "location" : undefined} className={`block rounded-md py-1.5 pr-2 text-[13px] leading-5 transition ${section.level === 3 ? "pl-5" : "pl-3"} ${activeId === section.id ? "bg-[#edf2dc] font-semibold text-brand-olive-strong" : "text-neutral-500 hover:bg-white hover:text-neutral-950"}`}>{section.title}</a>)}</div>}
          </div>)}
          {navigation.length === 0 && <p className="px-3 py-3 text-sm text-neutral-500">No matching sections.</p>}
        </nav>
      </aside>

      <div className="min-w-0 space-y-6">
        {docs.map((doc, docIndex) => <article key={doc.slug} id={doc.slug} className="scroll-mt-28 rounded-2xl border border-neutral-200/80 bg-white px-6 py-8 shadow-[0_10px_36px_rgba(35,42,16,0.035)] sm:px-10 sm:py-10">
          <div className="mb-8 border-b border-neutral-100 pb-6">
            <p className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#718b1d]">Guide {String(docIndex + 1).padStart(2, "0")}</p>
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">{doc.title}</h2>
          </div>
          <MarkdownBody doc={doc} docs={docs} />
        </article>)}
      </div>
    </div>
  </div>;
}
