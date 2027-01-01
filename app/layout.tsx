import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import PageScrollManager from "@/components/PageScrollManager";
import { metadataBase, siteUrl } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Brain OS | Your Personal Knowledge, Connected",
    template: "%s | Brain OS",
  },
  description: "Brain OS turns your files, browser activity, terminal history, and digital work into a private, searchable personal knowledge base for Windows, macOS, and Linux.",
  applicationName: "Brain OS",
  keywords: [
    "personal knowledge management",
    "AI second brain",
    "local-first AI",
    "personal knowledge base",
    "desktop AI assistant",
    "search work history",
    "private AI memory",
    "Brain OS",
  ],
  category: "technology",
  creator: "Orbit Studios",
  publisher: "Orbit Studios",
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Brain OS",
    title: "Brain OS | Your Personal Knowledge, Connected",
    description: "Turn your digital work into a private, searchable personal knowledge base with Brain OS.",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary",
    title: "Brain OS | Your Personal Knowledge, Connected",
    description: "Turn your digital work into a private, searchable personal knowledge base with Brain OS.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth scroll-pt-24`}
    >
      <body className="min-h-full flex flex-col"><CustomCursor /><PageScrollManager />{children}</body>
    </html>
  );
}
