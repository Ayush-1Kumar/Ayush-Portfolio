import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AmbientBackground } from "@/components/chrome/AmbientBackground";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { Footer } from "@/components/chrome/Footer";
import { Navbar } from "@/components/chrome/Navbar";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { site } from "@/lib/site";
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
  metadataBase: new URL(site.url),
  title: {
    default: "Ayush Kumar | Software Engineer — Backend & Cloud",
    template: "%s | Ayush Kumar",
  },
  description:
    "Ayush Kumar is a Software Engineer focused on backend systems, cloud infrastructure, APIs and databases. Ex-Software Engineer Intern at Prosperr.io. 600+ LeetCode problems. B.Tech CSE, MNNIT Allahabad.",
  keywords: [
    "Ayush Kumar",
    "Software Engineer",
    "Backend",
    "Cloud",
    "AWS",
    "Node.js",
    "Prosperr.io",
    "MNNIT Allahabad",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Ayush Kumar | Software Engineer — Backend & Cloud",
    description:
      "Backend, cloud, APIs and databases. Software Engineer Intern at Prosperr.io. 600+ LeetCode problems.",
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Kumar | Software Engineer — Backend & Cloud",
    description:
      "Backend, cloud, APIs and databases. Software Engineer Intern at Prosperr.io. 600+ LeetCode problems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-bg font-sans text-fg">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-[#061018]"
        >
          Skip to content
        </a>
        <AmbientBackground />
        <div className="noise" />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <div className="relative z-10 flex min-h-full flex-col">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
