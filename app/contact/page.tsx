import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Contact Orbit Studios",
  "Contact Orbit Studios with questions, feedback, or support requests about Brain OS, the private desktop knowledge assistant.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <Contact />
      <Footer />
    </>
  );
}
