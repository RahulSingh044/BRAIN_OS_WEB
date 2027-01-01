import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Privacy Policy and Data Handling",
  "Read how Brain OS handles captured activity, local storage, optional AI providers, API keys, user controls, and data deletion.",
  "/privacy",
);

export default function PrivacyPage() {
  return <><Navbar /><PrivacyPolicy /><Footer /></>;
}
