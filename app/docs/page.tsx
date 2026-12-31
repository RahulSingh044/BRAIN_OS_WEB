import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import Navbar from "@/components/Navbar";
import BrainOSFooter from "@/components/Footer";
import DocsContent, { type DocumentationFile } from "./DocsContent";

export const metadata: Metadata = {
  title: "Documentation | BrainOS",
  description: "Guides for setting up and using BrainOS, choosing AI providers, and managing your privacy.",
};

const files = [
  { slug: "guide", filename: "README.md", title: "User guide" },
  { slug: "getting-started", filename: "getting-started.md", title: "Getting started" },
  { slug: "everyday-use", filename: "everyday-use.md", title: "Everyday use" },
  { slug: "providers", filename: "providers.md", title: "AI providers" },
  { slug: "models", filename: "models.md", title: "AI providers" },
  { slug: "privacy", filename: "privacy.md", title: "Privacy" },
  { slug: "troubleshooting", filename: "troubleshooting.md", title: "Troubleshooting" },
];

export default function DocsPage() {
  const docs: DocumentationFile[] = files.map((file) => ({
    ...file,
    content: readFileSync(path.join(process.cwd(), "content", "docs", file.filename), "utf8"),
  }));

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f7f8f3] px-4 pb-20 pt-28 text-neutral-950 sm:px-6 md:px-10 lg:px-14">
        <DocsContent docs={docs} />
      </main>
      <BrainOSFooter />
    </>
  );
}
