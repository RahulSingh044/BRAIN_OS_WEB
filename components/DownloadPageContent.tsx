"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Laptop, Monitor, Terminal } from "lucide-react";

const platforms = [
  {
    slug: "windows",
    name: "Windows",
    package: "Installer",
    icon: Monitor,
    release: undefined,
    steps: [
      "Download the Brain OS installer when the verified release is published.",
      "Run the installer and follow the prompts.",
      "Open Brain OS from the Start menu.",
    ],
    note: "If Brain OS is already running, open it from the system tray.",
  },
  {
    slug: "mac",
    name: "macOS",
    package: "Apple silicon · ARM64",
    icon: Laptop,
    release: {
      version: "1.0.0",
      channel: "Stable release",
      minimumOS: "macOS 12 Monterey or later",
      downloads: [
        {
          label: "Download for Apple silicon",
          filename: "BrainOS-1.0.0-arm64.dmg",
          format: "Disk image · Recommended",
          size: "200 MB",
          href: "https://github.com/RahulSingh044/BRAIN_OS/releases/download/v1.0.0/BrainOS-1.0.0-arm64.dmg",
          sha256: "7740ae2979804c5a8c0b3e2ee421d04f3f1451719571f35fd5eaba2ca1834256",
        },
        {
          label: "Download ZIP archive",
          filename: "BrainOS-1.0.0-arm64.zip",
          format: "ZIP archive · App bundle",
          size: "192 MB",
          href: "https://github.com/RahulSingh044/BRAIN_OS/releases/download/v1.0.0/BrainOS-1.0.0-arm64.zip",
          sha256: "f49ea746f6e7d3b2c0b5bd6b981ca13de5bfbbd97084ea6f5275f45881193cea",
        },
      ],
    },
    steps: [
      "Install with the recommended DMG: open it from Downloads, drag BrainOS into Applications, then eject the mounted BrainOS disk image. If you chose the ZIP, double-click it to extract BrainOS.app and move the app into Applications.",
      "Open Applications in Finder. On the first launch, Control-click BrainOS and choose Open. Review the prompt, then choose Open again to approve this app.",
      "If launch is still blocked, try opening BrainOS once, then go to System Settings > Privacy & Security and choose Open Anyway for BrainOS. Only approve it if you downloaded it from the official release page.",
    ],
    note: "This build is ad-hoc signed, not Apple Developer ID-signed or notarized. macOS may ask you to approve the first launch. Only approve it if you downloaded Brain OS from the official release page.",
  },
  {
    slug: "linux",
    name: "Linux",
    package: "AppImage",
    icon: Terminal,
    release: undefined,
    steps: [
      "Save the Brain OS AppImage somewhere you plan to keep it.",
      "In your file manager, open its properties and allow execution under permissions.",
      "Open the AppImage to launch Brain OS.",
    ],
    note: "If Brain OS is already running in the background, open it from the system tray.",
  },
];

export default function DownloadPageContent() {
  const [selectedSlug, setSelectedSlug] = useState<(typeof platforms)[number]["slug"]>("windows");
  const selectedPlatform = platforms.find(({ slug }) => slug === selectedSlug) ?? platforms[0];
  const SelectedIcon = selectedPlatform.icon;

  useEffect(() => {
    const selectFromHash = () => {
      const hash = window.location.hash.slice(1);
      const platformHash = hash === "macos" ? "mac" : hash;
      const platform = platforms.find(({ slug }) => slug === platformHash);
      if (!platform) return;

      setSelectedSlug(platform.slug);
      window.setTimeout(() => {
        document.getElementById(platform.slug)?.scrollIntoView({ block: "start" });
      }, 50);
    };

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  return (
    <main className="min-h-screen bg-brand-ink px-6 pb-24 pt-32 font-sans text-zinc-100 selection:bg-brand-lime selection:text-black md:px-12 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <header className="grid items-end gap-10 border-b border-zinc-800 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-16">
          <div>
            <p className="mb-6 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-lime">BRAIN OS / DOWNLOADS</p>
            <h1 className="max-w-4xl text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-7xl">Your memory.<br /><span className="text-brand-lime">Your machine.</span></h1>
          </div>
          <p className="max-w-lg pb-1 text-base leading-7 text-zinc-400 sm:text-lg">Download Brain OS for your Mac, review the release details, and follow the installation steps. Windows and Linux builds are still in preparation.</p>
        </header>

        <nav aria-label="Select platform" className="sticky top-[72px] z-20 -mx-6 border-b border-zinc-800 bg-brand-ink/95 px-6 py-3 backdrop-blur md:-mx-12 md:px-12">
          <div role="tablist" aria-label="Platform releases" className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto">
            <span className="mr-2 shrink-0 text-[10px] font-mono uppercase tracking-widest text-zinc-600">Platform</span>
            {platforms.map(({ slug, name, icon: Icon }) => <button key={slug} id={`tab-${slug}`} type="button" role="tab" aria-selected={selectedSlug === slug} aria-controls="platform-release-panel" onClick={() => { setSelectedSlug(slug); window.history.replaceState(null, "", `#${slug}`); }} className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition ${selectedSlug === slug ? "border-brand-lime/60 bg-brand-lime/10 text-brand-lime" : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"}`}><Icon aria-hidden="true" className="h-3.5 w-3.5" />{name}</button>)}
          </div>
        </nav>

        <div id="platform-release-panel" role="tabpanel" aria-labelledby={`tab-${selectedSlug}`} className="scroll-mt-32">
        <section aria-labelledby="latest-release-heading" className="py-12 lg:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-lime">LATEST RELEASE / STABLE</p>
              <h2 id="latest-release-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Latest release</h2>
            </div>
            <span className={`rounded-full border px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider ${selectedPlatform.release ? "border-brand-lime/30 bg-brand-lime/10 text-brand-lime" : "border-zinc-700 text-zinc-400"}`}>{selectedPlatform.release ? selectedPlatform.release.channel : "Coming soon"}</span>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-brand-surface p-5 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-3 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xl font-semibold text-white">{selectedPlatform.release ? `Brain OS ${selectedPlatform.release.version}` : `No public ${selectedPlatform.name} release yet`}</p>
                <p className="mt-1 text-sm text-zinc-500">{selectedPlatform.release ? `${selectedPlatform.release.minimumOS} · ${selectedPlatform.package}` : "Version and release details will appear here when a build is published."}</p>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1"><SelectedIcon aria-hidden="true" className="h-5 w-5 text-zinc-500" /><span className="text-xs text-zinc-500">{selectedPlatform.package}</span></div>
            </div>
            {selectedPlatform.release ? <div className="grid gap-3 sm:grid-cols-2">
              {selectedPlatform.release.downloads.map((asset, index) => <a key={asset.filename} href={asset.href} download={asset.filename} className={`group flex min-h-32 flex-col justify-between rounded-xl border p-4 transition hover:-translate-y-0.5 hover:border-brand-lime/50 ${index === 0 ? "border-brand-lime/35 bg-brand-lime/[0.06]" : "border-zinc-800 bg-brand-panel"}`}>
                <span className="flex items-start justify-between gap-3"><span><span className="block text-sm font-semibold text-white">{asset.label}</span><span className="mt-1 block text-xs text-zinc-500">{asset.format} · {asset.size}</span></span><Download aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-lime transition-transform group-hover:translate-y-0.5" /></span>
                <span className="mt-4 break-all font-mono text-[10px] leading-4 text-zinc-500">{asset.filename}</span>
              </a>)}
            </div> : <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-zinc-500">There is no installer to download for this platform yet.</p>
              <div className="flex items-center gap-4">
                <a href={`#${selectedSlug}`} className="shrink-0 text-xs font-medium text-brand-lime hover:text-white">Setup instructions <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></a>
                <button type="button" disabled className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg bg-zinc-800 px-3.5 py-2.5 text-xs font-medium text-zinc-500"><Download className="h-3.5 w-3.5" /> Download unavailable</button>
              </div>
            </div>}
            {selectedPlatform.release && <details className="mt-5 border-t border-zinc-800 pt-4">
              <summary className="cursor-pointer text-xs font-medium text-zinc-400 transition hover:text-white">Verify download checksums (SHA-256)</summary>
              <dl className="mt-4 grid gap-3 text-[11px] leading-5">
                {selectedPlatform.release.downloads.map((asset) => <div key={asset.filename}>
                  <dt className="font-medium text-zinc-300">{asset.filename}</dt>
                  <dd className="mt-1 break-all font-mono text-zinc-500">{asset.sha256}</dd>
                </div>)}
              </dl>
            </details>}
          </div>
        </section>

        <section id="release-history" aria-labelledby="release-history-heading" className="scroll-mt-32 border-t border-zinc-800 pb-12 lg:pb-16">
          <div className="mb-6">
            <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-zinc-500">RELEASES / {selectedPlatform.name.toUpperCase()}</p>
            <h2 id="release-history-heading" className="text-3xl font-semibold tracking-tight text-white">All {selectedPlatform.name} releases</h2>
          </div>
          <div className="overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-brand-surface text-[10px] font-mono uppercase tracking-widest text-zinc-500"><tr><th className="px-5 py-4 font-medium">Version</th><th className="px-5 py-4 font-medium">Release date</th><th className="px-5 py-4 font-medium">Package</th><th className="px-5 py-4 font-medium">Download</th></tr></thead>
              <tbody>{selectedPlatform.release ? selectedPlatform.release.downloads.map((asset, index) => <tr key={asset.filename} className="border-t border-zinc-800 bg-brand-panel text-zinc-300"><td className="px-5 py-4 font-medium text-white">{selectedPlatform.release?.version}{index === 0 ? " · Latest" : ""}</td><td className="px-5 py-4 text-zinc-500">Current</td><td className="px-5 py-4">{asset.format}</td><td className="px-5 py-4"><a className="font-medium text-brand-lime hover:text-white" href={asset.href} download={asset.filename}>{asset.size} · Download</a></td></tr>) : <tr className="border-t border-zinc-800 bg-brand-panel"><td colSpan={4} className="px-5 py-8 text-center text-sm text-zinc-500">No {selectedPlatform.name} releases have been published yet.</td></tr>}</tbody>
            </table>
          </div>
        </section>
        </div>

        <section className="grid gap-5 border-t border-zinc-800 py-10 sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
          <div><p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">SYSTEM REQUIREMENTS</p><h2 className="mt-2 text-xl font-semibold text-white">What you&apos;ll need</h2></div>
          <p className="text-sm leading-6 text-zinc-400">{selectedPlatform.release ? `${selectedPlatform.release.minimumOS}. This build is for Apple silicon (ARM64). Allow about 200 MB for the disk image and additional space for the installed app.` : "A 64-bit desktop with a dual-core processor, at least 2 GB RAM (4 GB recommended), and about 200-300 MB of storage. Supported operating system versions will be listed with each release."}</p>
        </section>

        <section aria-labelledby="setup-guides-heading" className="border-t border-zinc-800 pt-12 lg:pt-16">
          <div className="mb-8">
            <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-zinc-500">INSTALL / {selectedPlatform.name.toUpperCase()}</p>
            <h2 id="setup-guides-heading" className="text-3xl font-semibold tracking-tight text-white">Set up on {selectedPlatform.name}</h2>
          </div>
          <article id={selectedSlug} className="scroll-mt-32 rounded-2xl border border-zinc-800 bg-brand-surface p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime/10 text-brand-lime"><SelectedIcon className="h-5 w-5" /></span><div><h3 className="text-xl font-semibold text-white">{selectedPlatform.name}</h3><p className="text-xs text-zinc-500">{selectedPlatform.package}</p></div></div><span className={`rounded-full border px-3 py-1 text-[10px] font-mono uppercase tracking-wider ${selectedPlatform.release ? "border-brand-lime/30 text-brand-lime" : "border-zinc-700 text-zinc-500"}`}>{selectedPlatform.release ? "Available now" : "Download coming soon"}</span></div>
            <ol className={`grid gap-4 pt-5 ${selectedPlatform.release ? "xl:grid-cols-3" : "md:grid-cols-3"}`}>{selectedPlatform.steps.map((step, index) => <li key={step} className={`flex gap-3 rounded-xl border border-zinc-800/80 bg-brand-panel p-4 text-sm leading-6 text-zinc-400 ${selectedPlatform.release ? "items-start" : ""}`}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[11px] font-semibold text-brand-lime">{index + 1}</span>{step}</li>)}</ol>
            <p className={`mt-5 border-t border-zinc-800 pt-4 text-xs leading-5 ${selectedPlatform.release ? "text-amber-200/80" : "text-zinc-500"}`}>{selectedPlatform.note}</p>
            {selectedPlatform.release && <details className="mt-3 rounded-lg border border-zinc-800 bg-brand-panel px-4 py-3">
              <summary className="cursor-pointer text-xs font-medium text-zinc-300">If macOS still blocks BrainOS</summary>
              <p className="mt-3 text-xs leading-5 text-zinc-500">Use this only if the Control-click and Privacy &amp; Security steps still do not open BrainOS. First confirm BrainOS is in Applications and came from the official release page. This removes the quarantine flag from BrainOS.app only; it does not change macOS security settings for other apps.</p>
              <code className="mt-3 block overflow-x-auto rounded-md bg-black/40 px-3 py-2 font-mono text-xs text-zinc-300">xattr -cr /Applications/BrainOS.app</code>
            </details>}
          </article>
        </section>

        <section className="mt-12 grid gap-5 border-t border-zinc-800 pt-8 sm:grid-cols-2 sm:items-center">
          <div><p className="text-sm font-medium text-zinc-200">Before using personal data</p><p className="mt-1 text-sm leading-6 text-zinc-500">Review the system requirements and what Brain OS records and sends.</p></div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium sm:justify-end"><Link href="/docs#getting-started" className="text-brand-lime underline decoration-brand-lime/40 underline-offset-4 hover:text-white">Getting started</Link><Link href="/docs#privacy" className="text-brand-lime underline decoration-brand-lime/40 underline-offset-4 hover:text-white">Privacy guide</Link></div>
        </section>
      </div>
    </main>
  );
}
