import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TermsOfUse from "@/components/TermsOfUse";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Terms of Use",
  "Review the terms covering Brain OS installation and use, your content and data, AI provider results, availability, and software disclaimers.",
  "/terms",
);

export default function TermsPage() {
  return <><Navbar /><TermsOfUse /><Footer /></>;
}
