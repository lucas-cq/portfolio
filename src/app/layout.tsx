import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/data";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Lucas Cummings · Software Engineer in Calgary",
  description:
    "Software engineer in Calgary. Builder of Strobe, fire alarm inspection software, and a FINTRAC-registered remittance platform.",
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
    title: "Lucas Cummings · Software Engineer in Calgary",
    description:
      "Software engineer in Calgary. Builder of Strobe, fire alarm inspection software, and a FINTRAC-registered remittance platform.",
    url: siteUrl,
    images: [
      {
        url: "/strobe/strobe-deadlines.v2.webp",
        width: 1440,
        height: 900,
        alt: "Lucas Cummings, Software Engineer, Calgary",
      },
    ],
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/strobe/strobe-deadlines.v2.webp"],
    title: "Lucas Cummings · Software Engineer in Calgary",
    description:
      "Software engineer in Calgary. Builder of Strobe, fire alarm inspection software, and a FINTRAC-registered remittance platform.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f5f0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
