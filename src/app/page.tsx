import Link from "next/link";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";

const CAPABILITIES = [
  {
    num: "01",
    title: "AI Buyer Qualification",
    description:
      "Conversational qualification in English and Hindi/Hinglish that extracts budget, preferred micro-market, property type, and timeline without feeling like a rigid form.",
  },
  {
    num: "02",
    title: "Explainable Intent Scoring",
    description:
      "Deterministic 0–100 scoring across budget compatibility, timeline urgency, location alignment, and engagement — giving agents transparent reasons behind every Hot, Warm, or Cold tier.",
  },
  {
    num: "03",
    title: "Unified Buyer–Agent Chat",
    description:
      "One continuous conversation between Buyer and EstateIQ Agent with seamless human takeover, real-time updates, and zero duplicate threads.",
  },
  {
    num: "04",
    title: "Human-Approved Follow-ups",
    description:
      "Personalized follow-up drafts for WhatsApp, Gmail, and EstateIQ Chat that always require explicit human approval before delivery.",
  },
];

const SHOWCASE_PROJECTS = [
  {
    num: "01",
    name: "Apex Crest Residences",
    location: "Whitefield, East Bengaluru",
    price: "₹85 L – ₹2.2 Cr",
    types: "2, 3 & 4 BHK Residences",
    image: "/images/penthouse-terrace.jpg",
  },
  {
    num: "02",
    name: "Veridian Park Villas",
    location: "Sarjapur Road, Bengaluru",
    price: "₹1.8 Cr – ₹3.8 Cr",
    types: "3 & 4 BHK Gated Villas",
    image: "/images/courtyard-villa.jpg",
  },
  {
    num: "03",
    name: "Horizon Business Lofts",
    location: "Gachibowli, Hyderabad",
    price: "₹55 L – ₹1.35 Cr",
    types: "Studios, Lofts & Suites",
    image: "/images/interior-living.jpg",
  },
];

export default function HomePage() {
  return (
    <PublicShell>
      {/* HERO SECTION (Virelune Hero with Glow Mint & Glow Yellow ambient blurs) */}
      <section className="relative overflow-hidden border-b border-[#E3E2DC] bg-[#F7F6F2] pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-[120px] lg:pt-24">
        {/* Ambient Virelune Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#C8F0BE]/50 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#EFF29B]/60 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          {/* Eyebrow Row */}
          <Reveal>
            <div className="mb-6 flex items-center justify-between border-b border-[#E3E2DC] pb-4">
              <span className="v-label text-[#5C5C57]">AI Real Estate Sales &amp; Lead Platform</span>
              <span className="v-number text-[#5C5C57]">2026</span>
            </div>
          </Reveal>

          {/* Wordmark / H1 */}
          <Reveal delay={0.05}>
            <h1 className="v-h1 max-w-5xl text-[#111111]">
              Clarity for every property inquiry.
            </h1>
          </Reveal>

          {/* Intro Row */}
          <div className="mt-12 grid items-end gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="v-body-large text-[#5C5C57]">
                EstateIQ connects prospective buyers with curated residential projects through
                natural AI conversations, while giving sales teams explainable intent scoring,
                pipeline control, and human-approved follow-ups.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/chat"
                  className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full bg-[#111111] px-6 text-white hover:bg-[#D8F05E] hover:text-[#111111]"
                >
                  <MessageSquareText className="h-4 w-4" />
                  Start AI Chat
                </Link>
                <Link
                  href="/capture"
                  className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full border border-[#E3E2DC] bg-white px-6 text-[#111111] hover:border-[#111111]"
                >
                  Submit Inquiry
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="lg:col-span-7">
              <div className="group overflow-hidden rounded-2xl border border-[#E3E2DC] bg-white">
                <div className="aspect-[16/10] overflow-hidden bg-[#E3E2DC]">
                  <img
                    src="/images/hero-architecture.jpg"
                    alt="Minimalist modern residential architecture"
                    className="v-image-zoom h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span className="v-label text-[#5C5C57]">
                    Curated Residential Architecture
                  </span>
                  <span className="v-number text-xs text-[#A6A6A1]">01 / PORTFOLIO</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="border-b border-[#E3E2DC] bg-white py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E3E2DC] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="v-label mb-3 text-[#5C5C57]">01 / Introduction</p>
                <h2 className="v-h2 text-[#111111]">Built for high-trust property sales.</h2>
              </div>
              <Link
                href="/about"
                className="v-link-hover v-underline inline-flex items-center gap-1 text-sm font-medium text-[#111111]"
              >
                About EstateIQ <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/interior-living.jpg"
                    alt="Minimalist modern residential interior"
                    className="v-image-zoom h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="space-y-6 lg:col-span-6">
              <h3 className="v-h3 text-[#111111]">
                From first inquiry to scheduled site visit, with zero guesswork.
              </h3>
              <p className="v-body text-[#5C5C57]">
                Traditional real estate CRMs bury agents under unorganized inquiries. EstateIQ
                separates the buyer experience from the internal sales workspace — qualifying
                prospects naturally in English or Hinglish, scoring intent deterministically, and
                surfacing clear next steps in one calm interface.
              </p>
              <div className="grid grid-cols-2 gap-4 border-t border-[#E3E2DC] pt-6">
                <div>
                  <p className="v-display-number text-[#111111]">0–100</p>
                  <p className="v-small mt-1 text-[#5C5C57]">Explainable intent scoring</p>
                </div>
                <div>
                  <p className="v-display-number text-[#111111]">2-Way</p>
                  <p className="v-small mt-1 text-[#5C5C57]">AI &amp; human takeover chat</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CAPABILITIES SECTION */}
      <section className="border-b border-[#E3E2DC] bg-[#F7F6F2] py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="v-label mb-3 text-[#5C5C57]">02 / Platform Capabilities</p>
                <h2 className="v-h2 text-[#111111]">Designed for real sales workflows.</h2>
              </div>
              <Link
                href="/work"
                className="v-link-hover v-underline inline-flex items-center gap-1 text-sm font-medium text-[#111111]"
              >
                Explore all capabilities <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.num} delay={idx * 0.08}>
                <div className="v-link-hover h-full rounded-2xl border border-[#E3E2DC] bg-white p-7 hover:border-[#111111]/40">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="v-number text-[#5C5C57]">{cap.num}</span>
                    <span className="h-2 w-2 rounded-full bg-[#D8F05E] ring-1 ring-[#111111]" />
                  </div>
                  <h3 className="v-h4 text-[#111111]">{cap.title}</h3>
                  <p className="v-body mt-3 text-[#5C5C57]">{cap.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED INVENTORY SHOWCASE */}
      <section className="border-b border-[#E3E2DC] bg-white py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="v-label mb-3 text-[#5C5C57]">03 / Property Inventory</p>
                <h2 className="v-h2 text-[#111111]">Curated residential developments.</h2>
              </div>
              <Link
                href="/chat"
                className="v-link-hover v-underline inline-flex items-center gap-1 text-sm font-medium text-[#111111]"
              >
                Ask our AI advisor <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {SHOWCASE_PROJECTS.map((proj, idx) => (
              <Reveal key={proj.name} delay={idx * 0.1}>
                <Link
                  href="/chat"
                  className="group block overflow-hidden rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E3E2DC]">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      className="v-image-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#5C5C57]">
                      <span className="v-number">{proj.num}</span>
                      <span>{proj.price}</span>
                    </div>
                    <h3 className="v-h4 mt-2 text-[#111111]">{proj.name}</h3>
                    <p className="v-small mt-1 text-[#5C5C57]">{proj.location}</p>
                    <p className="v-label mt-3 text-[#A6A6A1]">{proj.types}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-[#111111] py-20 text-[#F7F6F2] lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="v-label mb-4 text-[#8C8C87]">Start Here</p>
                <h2 className="v-h2 text-white">
                  Looking for a home, or managing a sales pipeline?
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/chat"
                  className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full bg-[#D8F05E] px-6 text-[#111111] hover:bg-[#EFF29B]"
                >
                  Chat as a Buyer
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-white hover:border-[#D8F05E] hover:text-[#D8F05E]"
                >
                  Agent CRM Login
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
