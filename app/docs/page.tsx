import { readFileSync } from "node:fs";
import path from "node:path";
import Navbar from "@/components/Navbar";
import BrainOSFooter from "@/components/Footer";
import DocsContent, { type DocumentationFile } from "./DocsContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Documentation: Setup, AI Providers, and Privacy",
  "Learn how to install and use Brain OS, configure AI providers and models, manage your local knowledge base, and troubleshoot common issues.",
  "/docs",
);

const files = [
  { slug: "guide", filename: "README.md", title: "User guide" },
  { slug: "getting-started", filename: "getting-started.md", title: "Getting started" },
  { slug: "everyday-use", filename: "everyday-use.md", title: "Everyday use" },
  { slug: "providers", filename: "providers.md", title: "AI providers" },
  { slug: "models", filename: "models.md", title: "Models and configuration" },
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
      <main className="min-h-screen bg-brand-paper px-4 pb-20 pt-28 text-neutral-950 sm:px-6 md:px-10 lg:px-14">
        <DocsContent docs={docs} />
      </main>
      <BrainOSFooter />
    </>
  );
}
