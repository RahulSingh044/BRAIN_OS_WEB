import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrivacyPolicy from "@/components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | Brain OS",
  description: "How the Brain OS desktop application records activity locally and processes information with optional AI providers.",
};

export default function PrivacyPage() {
  return <><Navbar /><PrivacyPolicy /><Footer /></>;
}
