import type { Metadata } from "next";
import About from "@/components/About";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Orbit Studios | Brain OS",
  description:
    "Learn about Orbit Studios, the team behind Brain OS, and our work exploring personal knowledge systems, local AI, and contextual computing.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <About />
      <Footer />
    </>
  );
}
