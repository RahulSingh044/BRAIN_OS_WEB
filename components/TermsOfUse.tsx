import Link from "next/link";
import { ArrowUpRight, ScrollText } from "lucide-react";

const sections = [
  { id: "acceptance", title: "Agreement and scope" },
  { id: "use", title: "Using Brain OS" },
  { id: "your-content", title: "Your content and data" },
  { id: "ai-providers", title: "AI providers and results" },
  { id: "release", title: "Availability and changes" },
  { id: "ownership", title: "Ownership" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "contact", title: "Contact" },
];

export default function TermsOfUse() {
  return (
    <main className="min-h-screen bg-brand-ink px-6 pb-24 pt-32 font-sans text-zinc-100 selection:bg-brand-lime selection:text-black md:px-12 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl border-b border-zinc-800 pb-10 sm:pb-14">
          <p className="mb-5 flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-brand-lime"><ScrollText className="h-4 w-4" /> BRAIN OS / DESKTOP APP</p>
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">Terms of use</h1>
          <p className="mt-5 text-sm text-zinc-500">Last updated: 31 December 2026</p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">These terms describe the basic conditions for installing and using the Brain OS desktop application. By installing or using Brain OS, you agree to these terms. If you do not agree, do not install or use the application.</p>
        </header>

        <div className="grid gap-10 pt-10 lg:grid-cols-[230px_minmax(0,760px)] lg:gap-16">
          <nav aria-label="Terms of use sections" className="self-start lg:sticky lg:top-24">
            <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-zinc-600">ON THIS PAGE</p>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {sections.map(({ id, title }) => <a key={id} href={`#${id}`} className="rounded-md border border-zinc-800 px-3 py-2 text-xs text-zinc-400 transition hover:border-zinc-600 hover:text-white lg:border-0 lg:px-2">{title}</a>)}
            </div>
          </nav>

          <article className="min-w-0 divide-y divide-zinc-800">
            <section id="acceptance" className="scroll-mt-28 pb-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Agreement and scope</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">These terms apply to the Brain OS desktop application and its built-in features. Third-party providers and software used with Brain OS may have separate terms that apply to their services.</p>
            </section>

            <section id="use" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Using Brain OS</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Use Brain OS only on a device you are authorized to use and in compliance with applicable laws and the rights of others. You are responsible for the files, commands, browser activity, and other material you make available to the app.</p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">Do not use Brain OS to access or collect information without authorization, interfere with another person’s device or data, or submit unlawful material to an AI provider.</p>
            </section>

            <section id="your-content" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Your content and data</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">You keep your rights to the files and other content you use with Brain OS. The app stores activity records, chats, memories, and indexed data locally. When you enable AI tasks, selected information may be sent to your configured provider as explained in the <Link className="text-brand-lime underline underline-offset-4" href="/privacy">Privacy Policy</Link>.</p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">You are responsible for maintaining backups of important data and for checking that your use of Brain OS is appropriate for the information on your device, including work or shared-device data.</p>
            </section>

            <section id="ai-providers" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">AI providers and results</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS uses Groq and OpenRouter to provide AI services. You enter an API key from a supported provider; Brain OS selects compatible models automatically. The provider’s terms, privacy practices, availability, and charges apply to requests it processes. Review those terms before connecting a key.</p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">AI-generated answers may be incomplete or incorrect. Review important results against the original file or activity record before relying on them.</p>
            </section>

            <section id="release" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Availability and changes</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS is under development. Features, supported operating systems, and release availability may change. Preview or early builds may contain errors, may change or stop working, and may not be suitable for critical work. Back up important data before installing or updating a build.</p>
            </section>

            <section id="ownership" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Ownership</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS and its branding, design, and software are owned by their respective rights holders. These terms do not transfer ownership of the application or your content. Any license included with a particular release also applies to that release.</p>
            </section>

            <section id="disclaimers" className="scroll-mt-28 py-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Disclaimers</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">Brain OS is provided as available during development. To the extent permitted by applicable law, no guarantee is made that the application will be uninterrupted, error-free, or suitable for every purpose. Nothing in these terms limits rights or remedies that cannot be limited under applicable law.</p>
            </section>

            <section id="contact" className="scroll-mt-28 pt-9">
              <h2 className="text-2xl font-semibold tracking-tight text-white">Contact</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">For questions about these terms, contact Orbit Studios at <a className="text-brand-lime underline underline-offset-4" href="mailto:rahulsingh.dev.36@gmail.com">rahulsingh.dev.36@gmail.com</a>.</p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
