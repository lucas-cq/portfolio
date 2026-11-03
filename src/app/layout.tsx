import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Lucas Cummings · Software Engineer",
  description:
    "Full stack developer with 4+ years shipping TypeScript, Node.js, and React products to production. Owned a FINTRAC-registered Canadian remittance platform end to end, including KYC/AML onboarding and Interac e-Transfer reconciliation, plus a production OpenAI LLM integration.",
  keywords: [
    "Lucas Cummings",
    "Software Engineer",
    "Full Stack Developer",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Drizzle ORM",
    "Google Cloud",
    "OpenAI API",
    "LLM",
    "Flutter",
    "Fintech",
    "FINTRAC",
    "Payments",
    "Calgary",
    "Remote Canada",
  ],
  authors: [{ name: "Lucas Cummings" }],
  openGraph: {
    title: "Lucas Cummings · Software Engineer",
    description:
      "Software engineer building fintech and AI products across TypeScript, Node.js, React, and PostgreSQL.",
    url: siteUrl,
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucas Cummings · Software Engineer",
    description:
      "Software engineer building fintech and AI products across TypeScript, Node.js, React, and PostgreSQL.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
