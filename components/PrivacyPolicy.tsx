import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const sections = [
  { id: "scope", title: "Scope and accounts" },
  { id: "local-data", title: "Activity stored locally" },
  { id: "ai-processing", title: "AI processing" },
  { id: "providers", title: "Providers and API keys" },
  { id: "controls", title: "Your controls" },
  { id: "retention", title: "Storage and deletion" },
  { id: "terminal", title: "Terminal capture" },
  { id: "security", title: "Security" },
  { id: "contact", title: "Contact" },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-brand-ink px-6 pb-24 pt-32 font-sans text-zinc-100 selection:bg-brand-lime selection:text-black md:px-12 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl border-b border-zinc-800 pb-10 sm:pb-14">
          <p className="mb-5 flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-brand-lime"><ShieldCheck className="h-4 w-4" /> BRAIN OS / DESKTOP APP</p>
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">Privacy policy</h1>
          <p className="mt-5 text-sm text-zinc-500">Last updated: 31 December 2026</p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">This policy explains what Brain OS can record on your computer, what stays local, and what may be sent to an AI provider when you enable those features. Brain OS is designed for local use and does not require a Brain OS account.</p>
        </header>

        <div className="grid gap-10 pt-10 lg:grid-cols-[230px_minmax(0,760px)] lg:gap-16">
          <nav aria-label="Privacy policy sections" className="self-start lg:sticky lg:top-24">
            <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-zinc-600">ON THIS PAGE</p>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {sections.map(({ id, title }) => <a key={id} href={`#${id}`} className="rounded-md border border-zinc-800 px-3 py-2 text-xs text-zinc-400 transition hover:border-zinc-600 hover:text-white lg:border-0 lg:px-2">{title}</a>)}
            </div>
          </nav>

          <article className="min-w-0 divide-y divide-zinc-800">
            <section id="scope" className="scroll-mt-28 pb-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Scope and accounts</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">This policy is for the Brain OS desktop application. The app has no Brain OS sign-in or hosted account profile. Your activity history, chats, memories, and indexed file data are kept in local databases on your computer. If you use AI features, selected information described below is sent to the Groq or OpenRouter provider connected with your API key. Brain OS selects compatible models automatically; you do not choose a model.</p>
            </section>

            <section id="local-data" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Activity stored locally</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">When Brain OS is running, it can record activity in the background, including before you import a folder or connect an AI provider. Depending on the feature and your settings, local records can include:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400">
                <li>File changes under your home folder and supported files in folders you import.</li>
                <li>Application activity, window information, and session times.</li>
                <li>Terminal commands, working directories, timestamps, and exit codes from supported shells.</li>
                <li>Page titles and URLs available to the Brain OS browser extension.</li>
                <li>Chats, conversation titles, memories, indexed file text, and image-related records.</li>
              </ul>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Anyone who can access your unlocked desktop may be able to open Brain OS and read locally stored history.</p>
            </section>

            <section id="ai-processing" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">AI processing</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">When an AI feature runs, Brain OS sends the inputs needed for that task to the provider connected with your API key. Brain OS selects a compatible model automatically. Depending on the feature, those inputs can include:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400">
                <li><strong className="text-zinc-200">Chat:</strong> your question, relevant search results, and memories.</li>
                <li><strong className="text-zinc-200">Working memory and memory classification:</strong> recent conversation turns or sentences from your latest message.</li>
                <li><strong className="text-zinc-200">File summaries:</strong> filenames, language, and selected file passages.</li>
                <li><strong className="text-zinc-200">Image understanding:</strong> a resized image for description or transcription.</li>
                <li><strong className="text-zinc-200">Timeline:</strong> activity events, names, commands, apps, and timestamps for summaries.</li>
                <li><strong className="text-zinc-200">Shared embeddings:</strong> search queries, remembered facts, file excerpts, and summaries sent to OpenRouter.</li>
              </ul>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Without a connected provider key, Brain OS can use rule-based planning and answers. AI features that need a provider may send their inputs when a key is connected. Providers may retain or process submitted data under their own terms and policies, and may charge for requests.</p>
            </section>

            <section id="providers" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Providers and API keys</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS uses Groq and OpenRouter to provide AI services. You enter an API key from a supported provider; Brain OS handles model selection automatically. When you save or test a key, Brain OS sends the key directly to that provider for verification. Saved keys are encrypted on your device.</p>
            </section>

            <section id="controls" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Your controls</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400">
                <li>On a fresh install, choosing <strong className="text-zinc-200">Skip for now</strong> leaves AI calls off. This does not turn off local activity recording.</li>
                <li>To stop new AI requests, clear task assignments and chat overrides or remove saved connections. This does not remove local records.</li>
                <li>To stop background activity capture, quit Brain OS from its system tray. Closing the main window only hides it.</li>
              </ul>
              <Link href="/docs#models" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-lime hover:text-white">Read how AI providers work <ArrowUpRight className="h-4 w-4" /></Link>
            </section>

            <section id="retention" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Storage and deletion</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS stores activity, chats, memories, indexed files, and retrieval data locally. Removing a provider connection clears its task assignments but leaves local records in place. The current user guide does not specify a fixed retention period or a built-in deletion workflow for local records. AI providers handle data sent to them under their own retention policies.</p>
            </section>

            <section id="terminal" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Terminal capture</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS can add command logging to PowerShell, Bash, Zsh, or Fish startup files. The added code is marked <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-brand-lime">BrainOS command capture</code>. On Windows, setup can also change the current user’s PowerShell execution policy to <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-brand-lime">RemoteSigned</code> when it is Undefined or Restricted.</p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">Quitting Brain OS does not remove installed shell hooks. They can continue writing a local command log independently. Review the <Link className="text-brand-lime underline underline-offset-4" href="/docs#privacy">privacy and stop instructions</Link> before removing them.</p>
            </section>

            <section id="security" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Security</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Local storage and provider connections have different protections. Saved API keys are encrypted on the device. Other local records are kept in app databases, so protect access to your computer and its backups. No method of storage or transmission can be guaranteed completely secure.</p>
            </section>

            <section id="contact" className="scroll-mt-28 pt-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Contact</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">For questions about this policy or Brain OS data handling, contact Orbit Studios at <a className="text-brand-lime underline underline-offset-4" href="mailto:rahulsingh.dev.36@gmail.com">rahulsingh.dev.36@gmail.com</a>.</p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
