/**
 * Case studies deliberately carry no link to a client's live site.
 *
 * A live URL points at whatever that site is today, which is not what I built
 * and not mine to present as current work: several of these engagements have
 * ended, and the sites have moved on since. The screenshots in `imageSrc` and
 * `artefacts` are the evidence instead - captures of the work as delivered,
 * which is the honest version. Every tile, card and CTA routes inward to
 * /work/<slug>, never off-site.
 *
 * Do not reintroduce a `liveUrl` field here.
 */
export type ProjectIndustry =
  | "enterprise"
  | "founder"
  | "public"
  | "luxury"
  | "fintech"
  | "sports"
  | "commerce"
  | "studio";

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  tagline: string;
  outcome: string;
  period: string;
  role: string;
  industry: ProjectIndustry;
  order: number;
  imageSrc: string;
  imageAlt: string;
  tags: readonly string[];
  summary: string;
  brief: string;
  workPoints: readonly { title: string; body: string }[];
  highlights: readonly string[];
  sections: readonly { heading: string; body: string }[];
  artefacts: readonly { src: string; alt: string; caption: string }[];
  featured: boolean;
};

// `featured` = appears on the home page. Keep it to 3-4 (the latest by recency).
// `/work` shows all case studies via getSortedCaseStudies() regardless of this flag.
export const CASE_STUDIES = [
  {
    slug: "origin-social",
    client: "Origin Social",
    title: "Origin Social",
    tagline: "Independent frontend and product engineering consultancy.",
    outcome: "Frontend engineering, technical architecture and design systems for commercial clients.",
    period: "03/2026 - present",
    role: "Senior Frontend & Product Engineering Consultant",
    industry: "studio",
    order: 0,
    imageSrc: "/images/projects/origin-social.svg",
    imageAlt: "Origin Social logo mark",
    tags: ["Next.js", "TypeScript", "Design systems", "Ecommerce", "AI-enabled engineering"],
    summary:
      "Origin Social Ltd is my independent technology consultancy, based in London. It provides frontend engineering, AI-enabled engineering, technical architecture, design systems and digital product development to commercial clients.",
    brief:
      "Clients need one senior engineer who can take a product from brand guidelines to production: design system, architecture, integrations, testing and deployment, held to the same standard throughout.",
    workPoints: [
      {
        title: "Brand to production",
        body: "I work directly with founders and leadership teams, from design system and Next.js architecture through content pipelines, email and deployment.",
      },
      {
        title: "Full-spectrum ownership",
        body: "Technical architecture, design systems, frontend engineering, ecommerce and testing, all held by one senior owner.",
      },
      {
        title: "AI-enabled engineering",
        body: "Claude Code as the primary engineering agent, Gemini over MCP for large-context analysis and a second opinion, reusable agent skills and repository-level instructions. Agent output passes the same review, typing, tests and CI as any other code.",
      },
    ],
    highlights: [
      "Striver Football taken from brand guidelines to a live Next.js site.",
      "LOVA: brand identity, design system and a headless Shopify storefront, pre-launch.",
      "Agent instructions and shared skills in every repository, so standards stay consistent.",
    ],
    sections: [
      {
        heading: "How it works",
        body: "Every engagement is different, but the standard is the same. One week is a brand system, the next a headless storefront or an editorial pipeline. A shared Next.js starter kit gives every new project the same agent instructions and skills from day one, so architecture, accessibility and code quality do not depend on who is typing.",
      },
      {
        heading: "Recent engagements",
        body: "Striver Football (design and front-end lead, ongoing): a live consumer brand in youth football, with a design system, Next.js architecture, headless WordPress editorial pipeline, video, transactional email and Vercel deployment. LOVA (ecommerce engineering and design partner): a premium lifestyle and wellness brand, pre-launch, where Origin Social is the white-label partner on brand identity, design system and a headless Next.js storefront on Shopify.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/origin-social.svg",
        alt: "Origin Social logo mark",
        caption: "Frontend engineering, technical architecture and design systems.",
      },
    ],
    featured: true,
  },
  {
    slug: "gafferboard",
    client: "Gafferboard",
    title: "Gafferboard",
    tagline: "A matchday board for grassroots football coaches.",
    outcome: "Live at gafferboard.com: pick, run and report a match from one phone screen.",
    period: "2026 - present",
    role: "Personal project, product and engineering",
    industry: "founder",
    order: 1,
    imageSrc: "/images/projects/gafferboard/cover.jpg",
    imageAlt: "Gafferboard cover card reading Pick the team on the touchline",
    tags: ["Next.js", "React 19", "TypeScript", "SCSS tokens", "Storybook", "MCP"],
    summary:
      "My own product. The squad, who is called up, the shape, the bench and every substitution on one screen that works on a phone. No account and no backend: the board lives in the browser.",
    brief:
      "Grassroots coaches pick the side on a scrap of paper, run subs from memory and type the team sheet into a parents' WhatsApp group by hand. Gafferboard puts all of that on the phone already in their pocket, and it has to work one-handed on a wet touchline.",
    workPoints: [
      {
        title: "Pick, match, full time",
        body: "Three steps that follow a real Saturday. Tick who is in, drop them into a formation, send the call-up. Start the clock and every substitution is logged with its minute. At full time the result and minutes played are ready to send.",
      },
      {
        title: "No account, no server",
        body: "Everything is stored in the browser. A squad moves to another phone in a compressed link or QR code that sits after the #, so the players' names never reach a server.",
      },
      {
        title: "A voice coaches recognise",
        body: "The copy talks like a coach, in two ways the coach picks between: a dry old pro or a warm optimist. Buttons, labels and anything about losing data stay plain whichever way is on.",
      },
    ],
    highlights: [
      "Designed, built, branded and launched solo, from first commit to live product.",
      "Privacy by architecture: no account, no backend, squads shared in a link that never touches a server.",
      "Every component story runs as a browser test with axe, so an accessibility regression fails CI.",
      "A custom MCP server in Node.js on the Instagram Graph API (11 tools) for insights and publishing, with read-only tools kept apart and every post needing my approval.",
    ],
    sections: [
      {
        heading: "Built for the touchline",
        body: "Drag players onto the pitch or tap to swap them. Bottom sheets follow the finger. Minutes played are tracked live, so everyone gets a fair go. Shirt clashes, missing positions and injured players are flagged before kick-off, not after.",
      },
      {
        heading: "Stack and architecture",
        body: "Next.js 16 App Router and React 19, TypeScript strict. The board logic is a pure reducer with its own unit tests, kept apart from the UI. Styling is a token-driven Sass layer with generated utility classes, no component library. Storybook 10 renders the real components, and every story runs in Chromium with axe through Vitest, with Playwright covering the journeys end to end. Lint, typecheck, tests and both builds run in CI on every push.",
      },
      {
        heading: "Brand and launch",
        body: "The name, the logo, the brand book and the voice guide are mine too, and the site, the launch film and the social posts all come from the same brand file. One team is free for good. A paid season pass for more teams, sync and a co-coach is planned for the 2027-28 season.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/gafferboard/matchday-steps.jpg",
        alt: "Three Gafferboard phone screens: picking a 4-3-3, the live match clock with minutes played, and the full-time result",
        caption: "Pick, match and full time: the three steps of a matchday.",
      },
      {
        src: "/images/projects/gafferboard/squad-callup.jpg",
        alt: "Three Gafferboard phone screens: the squad list with call-up ticks, the send call-up sheet, and substitutions with minutes played",
        caption: "Squad call-ups, the call-up ready for WhatsApp, and every sub logged to the minute.",
      },
    ],
    featured: true,
  },
  {
    slug: "lova",
    client: "LOVA",
    title: "LOVA",
    tagline: "Premium lifestyle and wellness brand on headless Shopify.",
    outcome: "Brand identity, design system and a headless Next.js storefront, pre-launch.",
    period: "2026 - present",
    role: "Ecommerce engineering and design partner",
    industry: "commerce",
    order: 8,
    imageSrc: "/images/projects/lova.svg",
    imageAlt: "LOVA wellness storefront",
    tags: ["Shopify", "Next.js", "TypeScript", "SCSS", "WebGL"],
    summary:
      "Through Origin Social, the white-label partner creating LOVA's premium ecommerce experience: brand identity, design system and a headless Next.js storefront on Shopify, with WebGL and motion detail.",
    brief:
      "A premium lifestyle and wellness brand needed to launch with a storefront that feels as considered as the product, ships consistent, on-brand surfaces at speed, and has performance and conversion built in from the start.",
    workPoints: [
      {
        title: "Headless storefront",
        body: "A headless Next.js storefront on Shopify, with a component and design-token system so the brand ships consistent, on-brand surfaces at speed.",
      },
      {
        title: "Conversion-focused UX",
        body: "Set the performance and conversion-focused UX approach ahead of launch, aligning engineering decisions directly to commercial outcomes.",
      },
    ],
    highlights: [
      "Brand identity and design system built alongside the storefront.",
      "Headless Next.js on Shopify, with WebGL and motion detail.",
    ],
    sections: [
      {
        heading: "Ecommerce as commercial engineering",
        body: "Owning the storefront architecture, customer journeys, design system, performance strategy and launch readiness. Every engineering decision maps to a commercial outcome: faster stores convert, on-brand components ship faster, and a token system keeps a growing catalogue consistent.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/lova.svg",
        alt: "LOVA storefront",
        caption: "Headless Shopify storefront with a tokenised design system.",
      },
    ],
    featured: false,
  },
  {
    slug: "liberty-blume",
    client: "Liberty Global",
    title: "Liberty Blume",
    tagline: "Multi-step lending platform for Liberty Global.",
    outcome: "Supported multi-million-euro revenue across a regulated lending journey.",
    period: "03/2025 - 07/2026",
    role: "Senior front-end engineer",
    industry: "fintech",
    order: 2,
    imageSrc: "/images/projects/liberty-blume/confirm-your-package.png",
    imageAlt: "Liberty Blume lending journey confirm your package step",
    tags: ["React", "Context API", "SCSS", "GCP", "Docker"],
    summary:
      "A 12+ step financial lending journey with digital signatures, scalable SCSS architecture, and a GCP/Docker delivery pipeline.",
    brief:
      "I led frontend architecture and delivery on a large-scale financial lending platform, working with product, design and commercial teams: package building, credit assessment, customer data capture and digital agreement signing. Every transition handles real money and real compliance.",
    workPoints: [
      {
        title: "12+ step journey architecture",
        body: "Architected a React application with context-based state across interconnected steps, supporting complex loan workflows.",
      },
      {
        title: "7-1 SCSS and BEM",
        body: "Designed a 7-1 SCSS architecture with BEM, delivering responsive, accessible UI components the wider team now uses as the standard.",
      },
      {
        title: "Performance and DevOps",
        body: "Optimised asset strategy, font loading and state management. Established Git workflows, GCP deployment pipelines and Docker-based environments.",
      },
    ],
    highlights: [
      "12+ step regulated lending journey with digital signatures.",
      "Scalable 7-1 SCSS and Context API architecture.",
      "GCP/Docker pipeline supporting multi-million-euro revenue platform.",
    ],
    sections: [
      {
        heading: "Constraints",
        body: "FCA-regulated journey, twelve steps, every transition logged for audit. Lending decisions and digital agreement on screen, behind a public marketing site. Team is distributed across three time zones; the front end has to be self-explanatory enough that the back-end and content teams can extend it without re-litigating component design.",
      },
      {
        heading: "Stack and architecture",
        body: "React + Context API for shared state across steps so the journey can pause, branch and resume without prop drilling. SCSS 7-1 with BEM, generated utility classes from a token map, container queries on the form components so the steps work at every viewport. Build deploys via GCP and Docker on a trunk-based workflow with required reviews and type checks. No CSS-in-JS, no global state library; the journey is intentionally legible.",
      },
      {
        heading: "Outcome",
        body: "The platform went live in production, supporting multi-million-euro revenue. The team extends the journey by composing existing tokens and components rather than authoring new SCSS, and the SCSS architecture is the standard it adopted.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/liberty-blume/address-details.png",
        alt: "Address details step in the lending journey",
        caption: "Address details capture in the multi-step flow.",
      },
      {
        src: "/images/projects/liberty-blume/affordability.png",
        alt: "Affordability assessment screen",
        caption: "Affordability step with clear validation states.",
      },
      {
        src: "/images/projects/liberty-blume/agreement.png",
        alt: "Digital agreement completion screen",
        caption: "Agreement and signature completion.",
      },
    ],
    featured: true,
  },
  {
    slug: "nannynow",
    client: "Nannynow",
    title: "Nannynow.co.uk",
    tagline: "Multi-tenant app for families who employ a nanny.",
    outcome: "Full-stack build: hours, expenses, approvals, holiday and pay statements.",
    period: "2026 - present",
    role: "Personal project, full-stack",
    industry: "founder",
    order: 3,
    imageSrc: "/images/projects/nannynow.jpg",
    imageAlt: "Screenshot of the Nannynow website homepage",
    tags: ["React", "TypeScript", "Node.js", "MySQL", "Stripe"],
    summary:
      "A multi-tenant childcare app for families who employ a nanny: hours, expenses, approvals, holiday and pay statements in one place. Built solo, full stack.",
    brief:
      "Families who employ a nanny end up running payroll admin on spreadsheets and messages. Nannynow gives the family and the nanny one shared record of hours, expenses and pay, with approvals on both sides.",
    workPoints: [
      {
        title: "Full vertical ownership",
        body: "React and TypeScript on the front, Node.js, Express and MySQL behind it. Data model, API, frontend and deployment owned in one coherent stack.",
      },
      {
        title: "Access and billing",
        body: "Role-based access per household, so each family and nanny sees only their own records, and Stripe billing for subscriptions.",
      },
    ],
    highlights: [
      "Multi-tenant data model with role-based access per household.",
      "Hours, expenses, approvals, holiday and pay statements.",
      "Stripe billing.",
    ],
    sections: [
      {
        heading: "Problem space",
        body: "Employing a nanny makes a family an employer, with hours to log, expenses to agree and pay to get right. The app has to make that admin calm and clear for both sides, on a phone.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/nannynow.jpg",
        alt: "Nannynow homepage",
        caption: "Nannynow homepage.",
      },
    ],
    featured: true,
  },
  {
    slug: "striver-football",
    client: "Striver.Football",
    title: "Striver.Football",
    tagline: "Live consumer brand in youth football, brand guidelines to production.",
    outcome: "Live brand site with a design system, headless editorial pipeline, video and transactional email.",
    period: "2026 - present",
    role: "Design and front-end lead",
    industry: "sports",
    order: 4,
    imageSrc: "/images/projects/striver-football.jpg",
    imageAlt: "Screenshot of the Striver.Football marketing site",
    tags: ["Next.js", "SCSS tokens", "WordPress", "Vercel"],
    summary:
      "Through Origin Social. Took Striver from brand guidelines to production: design system, Next.js architecture, a headless WordPress editorial pipeline, video, transactional email and Vercel deployment.",
    brief:
      "Striver needed a site that matched an existing brand strategy without drift between design files and production CSS.",
    workPoints: [
      {
        title: "Design system in code",
        body: "Token-driven SCSS with BEM components and container-query-first layout.",
      },
      {
        title: "Headless editorial",
        body: "WordPress for content, IMAGO for imagery, Mailchimp upsert for growth.",
      },
    ],
    highlights: [
      "Brand-as-code workflow with living design-system reference.",
      "Server components first with disciplined image handling.",
    ],
    sections: [
      {
        heading: "Brand as code",
        body: "Guidelines mirrored in the repo so drift is visible in review, not only in design files.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/striver-football.jpg",
        alt: "Striver marketing page",
        caption: "Editorial marketing layout with tokenised type.",
      },
    ],
    featured: true,
  },
  {
    slug: "estee-lauder-emea",
    client: "Estée Lauder Companies",
    title: "EMEA frontend modernisation",
    tagline: "Luxury retail frontend across seven brands.",
    outcome: "Frontend blueprint that became the standard for the global rollout.",
    period: "05/2022 - 02/2025",
    role: "Senior front-end engineer, EMEA",
    industry: "luxury",
    order: 5,
    imageSrc: "/images/projects/estee-lauder-emea/estee-lauder-uk.jpg",
    imageAlt: "Estée Lauder UK ecommerce homepage",
    tags: ["React", "JavaScript", "Drupal", "SCSS", "Luxury retail"],
    summary:
      "Led frontend modernisation for the EMEA team across Clinique, MAC, Bobbi Brown, Tom Ford Beauty, Jo Malone London, La Mer and Origins, on ecommerce platforms generating multi-million-euro revenue across Europe.",
    brief:
      "Seven luxury brands needed a shared technical approach without losing distinct brand expression in the UI.",
    workPoints: [
      {
        title: "Proof of concept",
        body: "The French and German markets moved first, the proof of concept for enterprise-wide adoption.",
      },
      {
        title: "Shared patterns",
        body: "Component and styling conventions that teams could adopt without homogenising brand voice.",
      },
    ],
    highlights: [
      "Seven luxury brands under one EMEA frontend strategy.",
      "Improved storefront performance, balancing brand consistency with regional needs.",
    ],
    sections: [
      {
        heading: "Outcome",
        body: "Blueprint adopted for global rollout with WCAG-conscious component libraries per brand constraints.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/estee-lauder-emea/estee-lauder-uk.jpg",
        alt: "Estée Lauder UK storefront homepage",
        caption: "Estée Lauder UK storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/jo-malone-london.jpg",
        alt: "Jo Malone London storefront homepage",
        caption: "Jo Malone London storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/la-mer.jpg",
        alt: "La Mer UK storefront homepage",
        caption: "La Mer UK storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/clinique.jpg",
        alt: "Clinique UK storefront homepage",
        caption: "Clinique UK storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/mac.jpg",
        alt: "MAC Cosmetics UK storefront homepage",
        caption: "MAC Cosmetics UK storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/tom-ford-beauty.jpg",
        alt: "Tom Ford Beauty UK storefront homepage",
        caption: "Tom Ford Beauty UK storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/origins.jpg",
        alt: "Origins UK storefront homepage",
        caption: "Origins UK storefront.",
      },
      {
        src: "/images/projects/estee-lauder-emea/bobbi-brown.jpg",
        alt: "Bobbi Brown UK storefront homepage",
        caption: "Bobbi Brown UK storefront.",
      },
    ],
    featured: false,
  },
  {
    slug: "cheam-sports-fc",
    client: "Cheam Sports FC",
    title: "Cheam Sports FC",
    tagline: "Production platform for 100+ families.",
    outcome: "Single config file makes the codebase forkable for other grassroots clubs.",
    period: "2024 - 2026",
    role: "Personal project, full-stack",
    industry: "sports",
    order: 6,
    imageSrc: "/images/projects/cheam-sports-fc.jpg",
    imageAlt: "Screenshot of the Cheam Sports FC club website",
    tags: ["Next.js", "Stripe", "Drizzle", "PWA"],
    summary:
      "A club platform replacing manual admin for 100+ families. Solo full-stack build in Next.js, React and TypeScript: authentication, role-based access, Stripe payments, a member portal and automated workflows.",
    brief:
      "Grassroots clubs need software that respects volunteer time and survives real payment edge cases.",
    workPoints: [
      {
        title: "Payments reconciliation",
        body: "Stripe webhooks into Google Apps Script so treasurers keep familiar spreadsheets.",
      },
      {
        title: "Social automation",
        body: "SVG match graphics rasterised with Sharp and OpenType.js per team colours.",
      },
    ],
    highlights: [
      "100+ families on production portal with web push.",
      "Forkable via club.config.ts for other clubs.",
    ],
    sections: [
      {
        heading: "Reliability",
        body: "Cron jobs, payment reminders, and defensive scraping where hosting limits required proxies.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/cheam-sports-fc.jpg",
        alt: "Club website",
        caption: "Member portal and public marketing surfaces.",
      },
    ],
    featured: true,
  },
  {
    slug: "bristol-city-council",
    client: "Bristol City Council",
    title: "Bristol design system",
    tagline: "GOV.UK-aligned React design system.",
    outcome: "WCAG 2.1 AA across components; 500,000+ residents served.",
    period: "12/2021 - 05/2022",
    role: "Senior front-end engineer",
    industry: "public",
    order: 7,
    imageSrc: "/images/projects/bristol.jpg",
    imageAlt: "Bristol City Council website homepage",
    tags: ["React", "Docusaurus", "GOV.UK", "Accessibility"],
    summary:
      "Led the rebuild of bristol.gov.uk with a new design system in React and Docusaurus, to GOV.UK and GDS standards. Still live, serving 500,000+ residents.",
    brief:
      "Council digital services needed accessible, consistent components engineers and content designers could trust.",
    workPoints: [
      {
        title: "Accessibility floor",
        body: "WCAG 2.1 AA across all documented components with test guidance.",
      },
      {
        title: "Mentorship",
        body: "Mentored two frontend associates on design systems, accessibility and public-sector practice. Component libraries and documentation standards were adopted across several council departments.",
      },
    ],
    highlights: [
      "500,000+ residents served through consistent digital services.",
      "Full WCAG 2.1 AA component library with Docusaurus docs.",
    ],
    sections: [
      {
        heading: "Public sector constraints",
        body: "Clarity and accessibility outweighed visual novelty; every component shipped with usage guidance.",
      },
    ],
    artefacts: [
      {
        src: "/images/projects/bristol.jpg",
        alt: "Bristol City Council public website",
        caption: "bristol.gov.uk homepage (interim hero until design-system capture is added).",
      },
    ],
    featured: false,
  },
] as const satisfies readonly CaseStudy[];

export type CaseStudySlug = (typeof CASE_STUDIES)[number]["slug"];

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "studio", label: "Studio" },
  { id: "enterprise", label: "Enterprise" },
  { id: "founder", label: "Founder" },
  { id: "commerce", label: "Ecommerce" },
  { id: "public", label: "Public sector" },
  { id: "luxury", label: "Luxury" },
  { id: "fintech", label: "Fintech" },
  { id: "sports", label: "Sports" },
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((p) => p.slug === slug);
}

export function getFeaturedCaseStudies(): readonly CaseStudy[] {
  return CASE_STUDIES.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getSortedCaseStudies(): readonly CaseStudy[] {
  return [...CASE_STUDIES].sort((a, b) => a.order - b.order);
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const sorted = getSortedCaseStudies();
  const idx = sorted.findIndex((p) => p.slug === slug);
  if (idx < 0) return sorted[0];
  return sorted[(idx + 1) % sorted.length];
}
