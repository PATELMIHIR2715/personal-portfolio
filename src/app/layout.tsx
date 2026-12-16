import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import PageLoader from "@/components/PageLoader";
import ScrollProgressRail from "@/components/ScrollProgressRail";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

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

const verificationToken = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mihir Patel (patelmihir2715) — Full Stack Engineer",
    template: "%s | Mihir Patel",
  },
  description:
    "Portfolio & engineering notes of Mihir Patel (patelmihir2715), Full Stack Developer at OpenXcell building React.js, Next.js, TypeScript, Node.js, PostgreSQL, Redis & BullMQ systems. Creator of CarpoolApp & Motibhai Amin Award Portal. 600+ DSA solved — Gandhinagar / Ahmedabad, India.",
  keywords: [
    "Mihir Patel",
    "Patel Mihir",
    "patelmihir2715",
    "patelmihir",
    "Mihir 2715",
    "Mihir Patel Gandhinagar",
    "Mihir Patel Ahmedabad",
    "Mihir Patel Full Stack Developer",
    "Mihir Patel Software Engineer",
    "Mihir Patel OpenXcell",
    "Mihir Patel Portfolio",
    "Full Stack Engineer React TypeScript",
    "Node.js PostgreSQL Redis Developer",
    "Next.js Architecture Portfolio",
    "RBAC Permission Matrix",
    "BullMQ Background Queues",
    "CarpoolApp Mihir Patel",
    "Motibhai Amin Award Portal",
  ],
  authors: [{ name: "Mihir Patel", url: SITE_URL }],
  creator: "Mihir Patel",
  publisher: "Mihir Patel",
  category: "Technology",
  ...(verificationToken ? { verification: { google: verificationToken } } : {}),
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
    title: "Mihir Patel (patelmihir2715) — Full Stack Engineer",
    description:
      "Full Stack Developer at OpenXcell building React, Next.js, TypeScript, Node.js, PostgreSQL & Redis systems. Case studies & 27 engineering deep dives.",
    url: SITE_URL,
    siteName: "Mihir Patel — Full Stack Engineer",
    locale: "en_US",
    alternateLocale: ["en_IN", "en_GB"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mihir Patel (patelmihir2715) — Full Stack Engineer",
    description:
      "Full Stack Developer at OpenXcell. React, TypeScript, Node.js, PostgreSQL, Redis & BullMQ. CarpoolApp, Motibhai Amin Portal, 600+ DSA solved.",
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
        identifier: "patelmihir2715",
        additionalName: "patelmihir2715",
        alternateName: [
          "Patel Mihir",
          "Mihir 2715",
          "Mihir Patel 2715",
          "patelmihir2715",
          "patelmihir",
        ],
        disambiguatingDescription:
          "Mihir Patel (GitHub: patelmihir2715) is a Full Stack Developer at OpenXcell specializing in React.js, Next.js, TypeScript, Node.js, PostgreSQL, Prisma ORM, Redis, BullMQ, and Socket.io; creator of CarpoolApp (50+ REST endpoints, Redis OTP, BullMQ) and the Gujarat State Library Motibhai Amin Award Portal (dol-gialib.com).",
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        image: `${SITE_URL}/mihir-avatar.png`,
        jobTitle: INITIAL_PERSONAL_INFO.title,
        description: INITIAL_PERSONAL_INFO.longAbout,
        worksFor: {
          "@type": "Organization",
          name: "OpenXcell",
          url: "https://www.openxcell.com",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Full Stack Software Engineer",
          occupationalCategory: "15-1252.00",
          skills:
            "React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, Prisma ORM, Redis, BullMQ, Socket.io, Role-Based Access Control (RBAC), REST API Architecture, Docker",
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "LDRP Institute of Technology & Research (LDRP-ITR)",
          },
          {
            "@type": "EducationalOrganization",
            name: "Government Polytechnic Gandhinagar",
          },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "B.E. in Computer Engineering (CGPA 7.9, 2023–2026)",
            credentialCategory: "degree",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Diploma in Information Technology (SPI 9.39/10, Gujarat ACPC Rank 531)",
            credentialCategory: "diploma",
          },
        ],
        workLocation: [
          {
            "@type": "Place",
            name: "Remote (Worldwide)",
          },
          {
            "@type": "Place",
            name: "India (IST)",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gandhinagar",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Full Stack Web Development",
          "React.js",
          "Next.js App Router",
          "TypeScript",
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "Prisma ORM",
          "Redis",
          "BullMQ",
          "Socket.io",
          "Role-Based Access Control (RBAC)",
          "Config-Driven UI Systems",
          "System Design",
          "Data Structures and Algorithms (600+ Solved, CodeChef 2-Star 1410)",
        ],
        sameAs: [
          INITIAL_PERSONAL_INFO.socials.github,
          INITIAL_PERSONAL_INFO.socials.linkedin,
          INITIAL_PERSONAL_INFO.socials.codechef,
          INITIAL_PERSONAL_INFO.socials.leetcode,
          "https://peerlist.io/patelmihir2715",
          "https://contra.com/patelmihir2715",
          "https://dev.to/patelmihir2715",
          "https://hashnode.com/@patelmihir2715",
        ],
        subjectOf: [
          {
            "@type": "CreativeWork",
            name: "Mihir Patel AI & LLM Factsheet",
            url: `${SITE_URL}/llms.txt`,
          },
          {
            "@type": "CreativeWork",
            name: "Mihir Patel Full Engineering Dossier",
            url: `${SITE_URL}/llms-full.txt`,
          },
        ],
        email: `mailto:${INITIAL_PERSONAL_INFO.email}`,
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: "Mihir Patel (patelmihir2715) — Full Stack Developer Portfolio",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Mihir Patel (patelmihir2715) — Full Stack Engineer",
        alternateName: ["Patel Mihir Portfolio", "patelmihir2715", "Mihir 2715"],
        description:
          "Official portfolio, architecture case studies, and 27 production engineering articles by Mihir Patel (patelmihir2715).",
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
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="Mihir Patel AI Factsheet (llms.txt)"
        />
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
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
