import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { InteractiveLayer } from "@/components/interactive/InteractiveLayer";
import "./globals.css";

/* Spec §2: weights 400/500/600 only. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://sourabh.dev";
const TITLE = "Sourabh Singh — DevOps & AI Engineer";
const DESCRIPTION =
  "I run production infrastructure and ship AI agents on top of it.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Sourabh Singh",
  },
  description: DESCRIPTION,
  applicationName: "sourabh.dev",
  authors: [{ name: "Sourabh Singh", url: SITE_URL }],
  creator: "Sourabh Singh",
  keywords: [
    "DevOps",
    "MLOps",
    "AI Engineer",
    "Kubernetes",
    "k3s",
    "Terraform",
    "Multi-agent AI",
    "Sourabh Singh",
    "Delhi NCR",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "sourabh.dev",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@sourabhh2807",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/* JSON-LD Person schema — embedded as inline <script> per Next.js docs. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sourabh Singh",
  jobTitle: "DevOps & AI Engineer",
  url: SITE_URL,
  email: "mailto:hello@sourabh.dev",
  sameAs: [
    "https://github.com/sourabhh2807",
    "https://linkedin.com/in/sourabh-singh-967714303",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi NCR",
    addressCountry: "IN",
  },
  knowsAbout: [
    "DevOps",
    "MLOps",
    "Kubernetes",
    "Terraform",
    "Multi-agent AI systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          // JSON.stringify is safe — no untrusted input. dangerouslySetInnerHTML
          // is the documented Next.js pattern for inline JSON-LD.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-bg text-primary antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <InteractiveLayer />
      </body>
    </html>
  );
}
