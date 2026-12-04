import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import PageLoader from "@/components/PageLoader";
import ScrollProgressRail from "@/components/ScrollProgressRail";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";

const interTight = localFont({
  src: "./fonts/inter-tight-latin.woff2",
  weight: "100 900",
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://patelmihir.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mihir Patel (patelmihir2715) — Full Stack Developer | Gandhinagar",
    template: "%s | Mihir Patel",
  },
  description:
    "Mihir Patel (Patel Mihir / patelmihir2715) is a Full Stack Developer in Gandhinagar & Ahmedabad, Gujarat at OpenXcell. Building React, Next.js, TypeScript, Node.js, PostgreSQL & Redis systems — 600+ DSA solved, CodeChef 2★.",
  keywords: [
    "Mihir",
    "Mihir Patel",
    "Patel Mihir",
    "Mihir 2715",
    "Mihir Patel 2715",
    "patelmihir2715",
    "patelmihir",
    "Mihir Gandhinagar",
    "Mihir Patel Gandhinagar",
    "Mihir Patel Ahmedabad",
    "Mihir Patel Gujarat",
    "Mihir Patel Full Stack Developer",
    "Mihir Patel Software Engineer",
    "Mihir Patel Portfolio",
    "Mihir Patel OpenXcell",
    "Mihir Patel LDRP",
    "React.js Developer Gandhinagar",
    "Node.js Developer Ahmedabad",
    "CarpoolApp Mihir Patel",
    "Motibhai Amin Award Portal",
  ],
  authors: [{ name: "Mihir Patel", url: SITE_URL }],
  creator: "Mihir Patel",
  publisher: "Mihir Patel",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Mihir Patel (patelmihir2715) — Full Stack Developer",
    description:
      "Portfolio & engineering blog of Mihir Patel (Gandhinagar, Gujarat) — Full Stack Developer at OpenXcell building React, TypeScript, Node.js, PostgreSQL & Redis systems.",
    url: SITE_URL,
    siteName: "Mihir Patel — Full Stack Developer",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/mihir-avatar.png",
        width: 800,
        height: 800,
        alt: "Mihir Patel — Full Stack Developer in Gandhinagar, India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mihir Patel (patelmihir2715) — Full Stack Developer",
    description:
      "Full Stack Developer at OpenXcell (Gandhinagar / Ahmedabad). CarpoolApp, Motibhai Amin Portal, CodeChef 2★, 600+ DSA solved.",
    images: ["/mihir-avatar.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: INITIAL_PERSONAL_INFO.name,
        givenName: "Mihir",
        familyName: "Patel",
        alternateName: [
          "Patel Mihir",
          "Mihir 2715",
          "Mihir Patel 2715",
          "patelmihir2715",
          "patelmihir",
          "Mihir",
        ],
        url: SITE_URL,
        image: `${SITE_URL}/mihir-avatar.png`,
        jobTitle: INITIAL_PERSONAL_INFO.title,
        description: INITIAL_PERSONAL_INFO.longAbout,
        worksFor: {
          "@type": "Organization",
          name: "OpenXcell",
          url: "https://www.openxcell.com",
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "LDRP Institute of Technology & Research (LDRP-ITR), Gandhinagar",
          },
          {
            "@type": "EducationalOrganization",
            name: "Government Polytechnic Gandhinagar",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gandhinagar",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        homeLocation: {
          "@type": "Place",
          name: "Gandhinagar / Ahmedabad, Gujarat, India",
        },
        knowsAbout: [
          "Full Stack Development",
          "React.js",
          "Next.js",
          "TypeScript",
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "Prisma ORM",
          "Redis",
          "BullMQ",
          "Socket.io",
          "Role-Based Access Control (RBAC)",
          "Data Structures and Algorithms",
        ],
        sameAs: [
          INITIAL_PERSONAL_INFO.socials.github,
          INITIAL_PERSONAL_INFO.socials.linkedin,
          INITIAL_PERSONAL_INFO.socials.codechef,
          INITIAL_PERSONAL_INFO.socials.leetcode,
        ],
        email: `mailto:${INITIAL_PERSONAL_INFO.email}`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Mihir Patel — Full Stack Developer Portfolio",
        alternateName: ["Patel Mihir Portfolio", "patelmihir2715", "Mihir 2715"],
        description:
          "Official portfolio, case studies, and engineering blog of Mihir Patel, Full Stack Developer from Gandhinagar, Gujarat.",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(window.location.pathname==='/'&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('mp-loading');}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#141414] font-sans antialiased selection:bg-[#D4430C] selection:text-white">
        <PageLoader />
        <ScrollProgressRail />
        <ServiceWorkerRegister />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
