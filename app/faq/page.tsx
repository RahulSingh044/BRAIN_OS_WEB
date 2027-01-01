import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "FAQ: Features, Privacy, and Availability",
  "Get answers about Brain OS features, local data storage, AI providers, supported platforms, system requirements, and release updates.",
  "/faq",
);

export default function FAQP() {
  return (
    <>
      <Navbar />
      <FAQ pageTitle />
    </>
  );
}
