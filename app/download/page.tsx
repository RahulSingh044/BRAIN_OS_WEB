import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadPageContent from "@/components/DownloadPageContent";
import { pageMetadata } from "@/lib/seo";
import { getDownloadFeed } from "@/lib/downloads";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Download for Windows, macOS, and Linux",
  "Check Brain OS desktop availability, system requirements, and setup guidance for Windows, macOS, and Linux. Verified releases will be listed here.",
  "/download",
);

export default async function DownloadPage() {
  const { downloads, error } = await getDownloadFeed();
  return (
    <>
      <Navbar />
      <DownloadPageContent downloads={downloads} downloadError={error} />
      <Footer />
    </>
  );
}
