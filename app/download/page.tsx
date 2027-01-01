import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadPageContent from "@/components/DownloadPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Download for Windows, macOS, and Linux",
  "Check Brain OS desktop availability, system requirements, and setup guidance for Windows, macOS, and Linux. Verified releases will be listed here.",
  "/download",
);

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <DownloadPageContent />
      <Footer />
    </>
  );
}
