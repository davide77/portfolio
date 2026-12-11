/**
 * About strip - 4:5 portrait left, two-paragraph bio right, two CTA chips,
 * four-column meta strip beneath. Mirrors the Figma source of truth
 * (③ Home / Desktop · About frame).
 */

import { CV_PDF_PATH } from "@/constants/config";

export const ABOUT_STRIP = {
  eyebrow: "06 · About · the one-paragraph version",
  headline: "Senior frontend and product engineer. Twenty years deep. My own consultancy now.",
  paragraphs: [
    "Twenty-plus years of commercial delivery for Sky, Estée Lauder, Liberty Global, Bristol City Council, EE and A+E Networks. I architect and ship enterprise-scale React and TypeScript platforms, set frontend standards that teams adopt, mentor engineers and work directly with product, design and commercial leads.",
    "Now I consult through my own company, Origin Social, on frontend engineering, technical architecture and design systems. AI-enabled engineering is part of how I deliver: agentic workflows, reusable agent skills and repository-level standards. Architecture, accessibility and code quality stay my responsibility, and AI-written code gets the same review and tests as any other.",
  ],
  portraitSrc: "/images/about/portrait.jpg",
  portraitAlt: "Portrait of Davide Domenghini",
  chips: [
    { label: "Download CV", href: CV_PDF_PATH, download: true },
    { label: "github.com/davide77", href: "https://github.com/davide77" },
  ],
  metaStrip: [
    {
      label: "Currently",
      body: "Consulting through Origin Social Ltd. Leading front end at Striver Football. Building LOVA on Shopify.",
    },
    {
      label: "Specialism",
      body: "React, Next.js, TypeScript, design systems, accessibility, ecommerce, AI-enabled engineering.",
    },
    {
      label: "Coaching",
      body: "Six years coaching youth football at Cheam Sports FC. Mentor on the same instincts.",
    },
    {
      label: "Based",
      body: "London. Italian. Twenty years in UK product teams.",
    },
  ],
} as const;
