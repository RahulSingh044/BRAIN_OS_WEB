import Hero from '@/components/Hero';
import Feature from '@/components/Features';
import Architecture from '@/components/Architecture';
import Securtiy from '@/components/Security';
import Download from '@/components/Download';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import FAQ from '@/components/FAQ';
import { canonicalUrl, pageMetadata } from "@/lib/seo";

const homeUrl = canonicalUrl("/");
const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Brain OS",
  applicationCategory: "ProductivityApplication",
  operatingSystem: ["Windows", "macOS", "Linux"],
  description: "A private, local-first personal knowledge system that makes digital work searchable and easier to recall.",
  ...(homeUrl ? { url: homeUrl } : {}),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareStructuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <Hero />
      <Feature />
      <Securtiy />
      <Architecture />
      <Download />
      <FAQ />
      <Footer />
    </>
  );
}
