import About from "@/components/About";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About Orbit Studios",
  "Meet Orbit Studios and learn why we are building Brain OS: a private personal knowledge system that connects your digital work with local-first AI.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <About />
      <Footer />
    </>
  );
}
