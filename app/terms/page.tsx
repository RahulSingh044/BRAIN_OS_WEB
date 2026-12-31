import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TermsOfUse from "@/components/TermsOfUse";

export const metadata: Metadata = {
  title: "Terms of Use | Brain OS",
  description: "Terms for installing and using the Brain OS desktop application.",
};

export default function TermsPage() {
  return <><Navbar /><TermsOfUse /><Footer /></>;
}
