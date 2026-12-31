import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadPageContent from "@/components/DownloadPageContent";

export const metadata: Metadata = {
  title: "Download Brain OS | Orbit Studios",
  description: "See Brain OS desktop availability for Windows, macOS, and Linux, and get ready for release.",
};

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <DownloadPageContent />
      <Footer />
    </>
  );
}
