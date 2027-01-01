import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";
import { Activity, ArrowDownToLine, Check, CircleAlert, Clock3, Globe, HardDrive, LockKeyhole, MousePointer2, ScrollText, Waypoints } from "lucide-react";

const extensionDownload = "/downloads/BrainOS-Browser-Extensions-2.0.0.zip";

export const metadata: Metadata = pageMetadata(
  "Brain OS Browser Extension: Install and Setup Guide",
  "Install the Brain OS browser extension in Chrome, Edge, Brave, or Firefox. Learn what it collects, how privacy consent works, and how sessions reach the desktop app.",
  "/browser-extension",
);

const collectedItems = [
  {
    icon: Globe,
    title: "Pages and navigation",
    description: "Page URLs, titles, domains, navigation events, headings, links, and available page metadata.",
  },
  {
    icon: ScrollText,
    title: "Page context",
    description: "Readable page text is extracted into structured chunks so Brain OS can connect the context of a browsing session.",
  },
  {
    icon: MousePointer2,
    title: "Selected text and interaction",
    description: "Text you select, plus interaction signals such as scrolling, visibility, and tab or window focus.",
  },
  {
    icon: Clock3,
    title: "Attention estimates",
    description: "Open, visible, and engaged durations. Engagement is a heuristic based on recent interactions, not proof that you read a page.",
  },
];

const installSteps = [
  {
    title: "Have Brain OS desktop ready",
    description: "Install Brain OS for your computer and open it. The extension checks for the desktop app during setup and needs it running to deliver browser sessions.",
  },
  {
    title: "Download and extract the ZIP",
    description: "Download and extract the all-browser ZIP to a folder you can keep. It contains separate Chrome-Edge-Brave and Firefox folders. Browsers load the extracted package, not the ZIP itself.",
  },
  {
    title: "Open your browser’s extension manager",
    description: "For Chrome, Edge, and Brave, open the extension manager and turn on Developer mode. For Firefox, open about:debugging and select This Firefox.",
  },
  {
    title: "Load the package for your browser",
    description: "For Chrome, Edge, or Brave, select Load unpacked and choose the Chrome-Edge-Brave folder. Leave the folder in place, then pin BrainOS Browser from the extensions menu. Firefox uses the separate temporary-install steps below.",
  },
  {
    title: "Review privacy consent and connect",
    description: "Open BrainOS Browser from the extensions menu. Read the consent screen, check the agreement box, and choose Accept & continue. If it reports Offline, start Brain OS desktop and choose Try again.",
  },
];

export default function BrowserExtensionPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-ink px-5 pb-24 pt-32 font-sans text-zinc-100 selection:bg-brand-lime selection:text-black sm:px-8 md:px-12 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <header className="grid gap-10 border-b border-zinc-800 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20 lg:pb-16">
            <div>
              <p className="mb-5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-lime">BRAIN OS / BROWSER EXTENSION</p>
              <h1 className="max-w-4xl text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-7xl">Your browsing,<br /><span className="text-brand-lime">part of the picture.</span></h1>
            </div>
            <div>
              <p className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">Connect pages you visit with the work you do in Brain OS. The extension builds browser sessions locally and sends completed sessions to the Brain OS desktop app on this computer.</p>
              <div className="mt-7 flex flex-wrap gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                <span className="rounded-full border border-zinc-700 px-3 py-1.5">Chrome</span>
                <span className="rounded-full border border-zinc-700 px-3 py-1.5">Microsoft Edge</span>
                <span className="rounded-full border border-zinc-700 px-3 py-1.5">Brave</span>
                <span className="rounded-full border border-zinc-700 px-3 py-1.5">Firefox</span>
                <span className="rounded-full border border-brand-lime/30 bg-brand-lime/[0.06] px-3 py-1.5 text-brand-lime">Chromium + Firefox</span>
              </div>
            </div>
          </header>

          <section aria-labelledby="extension-download-heading" className="grid gap-6 border-b border-zinc-800 py-8 sm:grid-cols-[1fr_auto] sm:items-center sm:py-10">
            <div>
              <p className="mb-2 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-lime">VERSION 2.0.0 / CHROMIUM PACKAGE</p>
              <h2 id="extension-download-heading" className="text-2xl font-semibold tracking-tight text-white">Install BrainOS Browser</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">ZIP archive · 178 KiB · Chrome, Edge, Brave, and Firefox. Separate browser builds are grouped in folders inside the archive.</p>
            </div>
            <a href={extensionDownload} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-lime px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:-translate-y-0.5 hover:bg-lime-300">
              <ArrowDownToLine aria-hidden="true" className="h-4 w-4" /> Download extension ZIP
            </a>
          </section>

          <section aria-label="Extension overview" className="grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-3">
            <div className="bg-brand-surface p-5 sm:p-6"><LockKeyhole aria-hidden="true" className="mb-4 h-5 w-5 text-brand-lime" /><h2 className="text-sm font-semibold text-white">Consent before collection</h2><p className="mt-2 text-sm leading-6 text-zinc-400">Collectors wait until you accept the current privacy policy.</p></div>
            <div className="bg-brand-surface p-5 sm:p-6"><HardDrive aria-hidden="true" className="mb-4 h-5 w-5 text-brand-lime" /><h2 className="text-sm font-semibold text-white">Sessions saved locally</h2><p className="mt-2 text-sm leading-6 text-zinc-400">Tab sessions and pending deliveries use browser local storage.</p></div>
            <div className="bg-brand-surface p-5 sm:p-6"><Waypoints aria-hidden="true" className="mb-4 h-5 w-5 text-brand-lime" /><h2 className="text-sm font-semibold text-white">Delivered to your desktop</h2><p className="mt-2 text-sm leading-6 text-zinc-400">Completed sessions are sent to the Brain OS app on this device.</p></div>
          </section>

          <section id="setup" aria-labelledby="setup-heading" className="scroll-mt-28 border-b border-zinc-800 py-14 lg:py-20">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-lime">SETUP / 5 STEPS</p>
              <h2 id="setup-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Add it to your browser</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">This is a manually loaded Chromium extension. Keep the extracted folder on your computer; don’t delete or move it after loading.</p>
            </div>
            <ol className="grid gap-3 lg:grid-cols-2">
              {installSteps.map((step, index) => <li key={step.title} className="flex gap-4 rounded-xl border border-zinc-800 bg-brand-surface p-5 sm:p-6">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-lime/10 font-mono text-xs font-semibold text-brand-lime">{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="font-semibold text-white">{step.title}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{step.description}</p></div>
              </li>)}
            </ol>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <a href="chrome://extensions" className="rounded-xl border border-zinc-800 bg-brand-panel p-4 transition hover:border-brand-lime/40"><span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500">Google Chrome</span><code className="mt-2 block text-sm text-brand-lime">chrome://extensions</code><span className="mt-3 block text-xs leading-5 text-zinc-500">Load unpacked → Chrome-Edge-Brave folder</span></a>
              <a href="edge://extensions" className="rounded-xl border border-zinc-800 bg-brand-panel p-4 transition hover:border-brand-lime/40"><span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500">Microsoft Edge</span><code className="mt-2 block text-sm text-brand-lime">edge://extensions</code><span className="mt-3 block text-xs leading-5 text-zinc-500">Load unpacked → Chrome-Edge-Brave folder</span></a>
              <a href="brave://extensions" className="rounded-xl border border-zinc-800 bg-brand-panel p-4 transition hover:border-brand-lime/40"><span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500">Brave</span><code className="mt-2 block text-sm text-brand-lime">brave://extensions</code><span className="mt-3 block text-xs leading-5 text-zinc-500">Load unpacked → Chrome-Edge-Brave folder</span></a>
              <a href="about:debugging#/runtime/this-firefox" className="rounded-xl border border-zinc-800 bg-brand-panel p-4 transition hover:border-brand-lime/40"><span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500">Mozilla Firefox</span><code className="mt-2 block text-sm text-brand-lime">about:debugging</code><span className="mt-3 block text-xs leading-5 text-zinc-500">Load Temporary Add-on → Firefox/manifest.json</span></a>
            </div>
            <p className="mt-4 text-xs leading-5 text-zinc-500">If an address link doesn’t open, paste it into the browser’s address bar. Firefox’s Load Temporary Add-on install is removed when Firefox restarts; a permanently installed Firefox release needs Mozilla signing.</p>
            <p className="mt-4 text-sm text-zinc-400">Need the desktop app first? <Link href="/download" className="font-medium text-brand-lime underline decoration-brand-lime/40 underline-offset-4 hover:text-white">Get Brain OS for your computer</Link>.</p>
          </section>

          <section id="privacy" aria-labelledby="privacy-heading" className="scroll-mt-28 border-b border-zinc-800 py-14 lg:py-20">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-lime">PRIVACY / WHAT IT COLLECTS</p>
              <h2 id="privacy-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Know what becomes part of a session</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">The extension asks for access to pages you visit so it can capture their context. Review and accept the privacy policy in the extension popup before collectors start. Chromium may describe this as access to all websites because the content script can run on any page.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {collectedItems.map(({ icon: Icon, title, description }) => <article key={title} className="rounded-xl border border-zinc-800 bg-brand-surface p-5 sm:p-6"><Icon aria-hidden="true" className="mb-5 h-5 w-5 text-brand-lime" /><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p></article>)}
            </div>
            <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-300/[0.04] p-5 sm:p-6">
              <div className="flex gap-3"><CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" /><div><h3 className="font-semibold text-amber-100">Sensitive pages</h3><p className="mt-2 text-sm leading-6 text-amber-100/70">This build does not include sensitive-site exclusions. Don’t enable collection on banking, healthcare, authentication, or other pages whose contents you don’t want captured. Explicitly selected text may be included in the session.</p></div></div>
            </div>
            <div className="mt-5 rounded-xl border border-zinc-800 bg-brand-panel p-5 sm:p-6">
              <h3 className="font-semibold text-white">Where sessions go</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">Completed sessions are queued in browser storage and sent to the Brain OS desktop app at the local address 127.0.0.1:3456. The extension manifest grants network access to that local address; it does not configure a remote extension upload service.</p>
            </div>
            <div className="mt-5 rounded-xl border border-zinc-800 bg-brand-panel p-5 sm:p-6">
              <h3 className="font-semibold text-white">Consent and stopping collection</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">Consent is stored in this browser and checked against the current policy version. This build does not yet provide a complete consent-withdrawal flow that stops trackers already running in open tabs. To stop future collection, disable or remove BrainOS Browser in your browser’s extension manager. Data already delivered to the desktop app is separate from the extension and isn’t deleted by removing the extension.</p>
              <Link href="/privacy" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-lime underline decoration-brand-lime/40 underline-offset-4 hover:text-white">Read the Brain OS Privacy Policy</Link>
            </div>
          </section>

          <section id="sessions" aria-labelledby="sessions-heading" className="scroll-mt-28 border-b border-zinc-800 py-14 lg:py-20">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-lime">HOW IT WORKS / TAB SESSIONS</p>
              <h2 id="sessions-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">One session keeps the browsing context together</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Pages opened in the same tab are grouped into one browser session. That gives Brain OS a timeline of page visits, context, and activity instead of a list of unrelated events.</p>
            </div>
            <ol className="grid gap-3 md:grid-cols-4">
              {[
                ["01", "Visit pages", "Navigation creates page visits inside the active tab session."],
                ["02", "Build context", "Page content and interaction signals are associated with each visit."],
                ["03", "Close the tab", "The extension finalizes the tab’s session and stores it in a local delivery queue."],
                ["04", "Send to Brain OS", "The extension posts the completed session to the desktop app. Failed deliveries stay queued and are retried."],
              ].map(([step, title, description]) => <li key={step} className="rounded-xl border border-zinc-800 bg-brand-surface p-5"><span className="font-mono text-xs text-brand-lime">{step}</span><h3 className="mt-4 font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p></li>)}
            </ol>
            <div className="mt-5 flex gap-3 rounded-xl border border-zinc-800 bg-brand-panel p-5"><Activity aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" /><p className="text-sm leading-6 text-zinc-400">Completed sessions are delivered to the Brain OS desktop app on <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-zinc-200">127.0.0.1:3456</code>. The extension keeps failed deliveries locally and retries periodically. Browser attention durations are estimates, not a record of what you were looking at.</p></div>
          </section>

          <section id="help" aria-labelledby="help-heading" className="scroll-mt-28 py-14 lg:py-20">
            <p className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-lime">TROUBLESHOOTING</p>
            <h2 id="help-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Quick fixes</h2>
            <div className="mt-7 divide-y divide-zinc-800 border-y border-zinc-800">
              <details className="group py-5"><summary className="cursor-pointer list-none font-medium text-zinc-200 marker:hidden">The extension says Brain OS wasn’t detected</summary><p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">Open the Brain OS desktop app, then open the extension popup and choose Try again. The extension checks its local desktop connection at 127.0.0.1:3456.</p></details>
              <details className="group py-5"><summary className="cursor-pointer list-none font-medium text-zinc-200 marker:hidden">I accepted the policy but don’t see a session yet</summary><p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">Sessions are grouped by tab and completed when a tab closes. Keep Brain OS desktop running so the extension can deliver completed sessions; queued uploads are retried if the desktop app was unavailable.</p></details>
              <details className="group py-5"><summary className="cursor-pointer list-none font-medium text-zinc-200 marker:hidden">The browser says the extension is unpacked</summary><p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">That is expected for Chrome, Edge, and Brave ZIP installs. Keep Developer mode enabled and leave the extracted folder in place. Firefox’s temporary add-on is removed when Firefox restarts.</p></details>
            </div>
          </section>

          <footer className="flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-brand-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div><p className="font-semibold text-white">Ready to connect your browser?</p><p className="mt-1 text-sm text-zinc-400">Download the ZIP, extract it, and load the folder in your browser.</p></div>
            <a href={extensionDownload} download className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-lime px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"><Check aria-hidden="true" className="h-4 w-4" /> Get BrainOS Browser</a>
          </footer>
        </div>
      </main>
      <Footer />
    </>
  );
}
