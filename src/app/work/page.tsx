import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";

const SHOWCASES = [
  {
    num: "01",
    category: "Qualification",
    title: "AI-Powered Lead Qualification",
    description:
      "Multi-step conversational workflow in English and Hinglish that captures budget, location, property type, and timeline without repeating answered questions.",
    image: "/images/hero-architecture.jpg",
  },
  {
    num: "02",
    category: "Prioritization",
    title: "Intelligent Lead Scoring",
    description:
      "Transparent 0–100 deterministic scoring across budget fit, urgency, micro-market match, and engagement — classifying every buyer into Hot, Warm, or Cold.",
    image: "/images/interior-living.jpg",
  },
  {
    num: "03",
    category: "Messaging",
    title: "Unified Buyer–Agent Communication",
    description:
      "One continuous thread between Buyer and EstateIQ Agent with real-time updates, human takeover controls, and approved follow-up delivery.",
    image: "/images/courtyard-villa.jpg",
  },
  {
    num: "04",
    category: "Sales Operations",
    title: "Lead Pipeline Management",
    description:
      "Visual drag-and-drop Kanban across New, Qualified, Visit, and Booked stages — keeping every stage change persisted and logged to the timeline.",
    image: "/images/penthouse-terrace.jpg",
  },
  {
    num: "05",
    category: "Scheduling",
    title: "Site Visit Scheduling",
    description:
      "Project slot booking with database-level double-booking protection, rescheduling, 24-hour reminder drafts, and one-click .ics calendar export.",
    image: "/images/courtyard-villa.jpg",
  },
  {
    num: "06",
    category: "Catalog",
    title: "Property Inventory Management",
    description:
      "Centralized residential inventory with live unit counts, pricing bands, and property types powering both buyer recommendations and agent matching.",
    image: "/images/interior-living.jpg",
  },
];

export default function WorkPage() {
  return (
    <PublicShell>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#E3E2DC] bg-[#F7F6F2] pb-16 pt-14 lg:pb-24 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#EFF29B]/60 blur-[110px]"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="v-label mb-4 text-[#5C5C57]">Platform Showcases</p>
            <h1 className="v-h1 max-w-4xl text-[#111111]">
              Systems built for clarity.
            </h1>
            <p className="v-body-large mt-6 max-w-2xl text-[#5C5C57]">
              Six integrated capabilities designed to help real estate sales teams qualify buyers,
              recommend matching properties, and close site visits faster.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Portfolio Grid (matching Work reference 120px/48px spacing & Project Cards) */}
      <section className="border-b border-[#E3E2DC] bg-white py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {SHOWCASES.map((item, idx) => (
              <Reveal key={item.num} delay={(idx % 2) * 0.1}>
                <article className="group overflow-hidden rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2]">
                  <div className="aspect-[16/10] overflow-hidden bg-[#E3E2DC]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="v-image-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="v-label text-[#5C5C57]">{item.category}</span>
                      <span className="v-number text-[#A6A6A1]">{item.num}</span>
                    </div>
                    <h2 className="v-h3 mt-3 text-[#111111]">{item.title}</h2>
                    <p className="v-body mt-3 text-[#5C5C57]">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#111111] py-20 text-[#F7F6F2] lg:py-24">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
          <div>
            <p className="v-label mb-3 text-[#8C8C87]">Try EstateIQ</p>
            <h2 className="v-h2 text-white">Experience the buyer or agent workflow.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/chat"
              className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full bg-[#D8F05E] px-6 text-[#111111] hover:bg-[#EFF29B]"
            >
              Try Public Buyer Chat
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-white hover:border-[#D8F05E] hover:text-[#D8F05E]"
            >
              Open Agent CRM
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
