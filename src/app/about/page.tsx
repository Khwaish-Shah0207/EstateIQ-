import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";

const DIFFERENTIATORS = [
  {
    num: "01",
    title: "Deterministic Scoring, Not Black-Box Guesses",
    detail: "0–100 intent scores computed from budget, timeline, location, and engagement rules.",
  },
  {
    num: "02",
    title: "Bilingual Buyer Conversations",
    detail: "Natural qualification in English and Hindi/Hinglish with structured field extraction.",
  },
  {
    num: "03",
    title: "Human-in-the-Loop Governance",
    detail: "Every outbound follow-up draft and CRM stage change respects human approval.",
  },
  {
    num: "04",
    title: "Single Continuous Thread",
    detail: "AI qualification and human agent takeover share one unified EstateIQ Agent identity.",
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#E3E2DC] bg-[#F7F6F2] pb-16 pt-14 lg:pb-24 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#C8F0BE]/50 blur-[110px]"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="v-label mb-4 text-[#5C5C57]">About EstateIQ</p>
            <h1 className="v-h1 max-w-4xl text-[#111111]">
              Thoughtful intelligence for real estate teams.
            </h1>
            <p className="v-body-large mt-6 max-w-2xl text-[#5C5C57]">
              EstateIQ was created to bridge the gap between how modern property buyers inquire
              and how high-performing sales teams qualify, prioritize, and follow through.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Biography / Mission & Vision */}
      <section className="border-b border-[#E3E2DC] bg-white py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 border-b border-[#E3E2DC] pb-6">
              <p className="v-label mb-2 text-[#5C5C57]">01 / Mission &amp; Vision</p>
              <h2 className="v-h2 text-[#111111]">Two journeys, one calm system.</h2>
            </div>
          </Reveal>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="group overflow-hidden rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="/images/courtyard-villa.jpg"
                    alt="Contemporary gated villa courtyard"
                    className="v-image-zoom h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="space-y-6 lg:col-span-7">
              <p className="v-body-large text-[#111111]">
                Buying a home is one of the highest-consideration decisions a family makes. Yet
                most property portals still treat buyers like form rows and leave agents guessing
                who is ready to visit.
              </p>
              <p className="v-body text-[#5C5C57]">
                Our mission is to replace cold, repetitive questionnaires with respectful,
                bilingual AI conversations that remember what a buyer has already shared and ground
                every recommendation in verified project inventory.
              </p>
              <p className="v-body text-[#5C5C57]">
                Behind the scenes, our deterministic scoring engine translates buyer signals into
                transparent 0–100 intent scores, so sales advisors spend their time with high-intent
                buyers while never letting warm leads go stale.
              </p>

              <div className="rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2] p-6">
                <p className="v-label mb-2 text-[#5C5C57]">Product Philosophy</p>
                <p className="v-h4 text-[#111111]">
                  AI should prepare the work — humans should always own the relationship.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities & Differentiators (Editorial List Rows) */}
      <section className="border-b border-[#E3E2DC] bg-[#F7F6F2] py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-10">
              <p className="v-label mb-2 text-[#5C5C57]">02 / Core Principles</p>
              <h2 className="v-h2 text-[#111111]">What sets EstateIQ apart.</h2>
            </div>
          </Reveal>

          <div className="divide-y divide-[#E3E2DC] border-y border-[#E3E2DC]">
            {DIFFERENTIATORS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.06}>
                <div className="grid gap-3 py-7 md:grid-cols-12 md:items-center">
                  <span className="v-number text-[#5C5C57] md:col-span-2">{item.num}</span>
                  <h3 className="v-h4 text-[#111111] md:col-span-5">{item.title}</h3>
                  <p className="v-body text-[#5C5C57] md:col-span-5">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#111111] py-20 text-[#F7F6F2] lg:py-24">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
          <div>
            <p className="v-label mb-3 text-[#8C8C87]">Experience EstateIQ</p>
            <h2 className="v-h2 text-white">See the platform in action.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/work"
              className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full bg-[#D8F05E] px-6 text-[#111111] hover:bg-[#EFF29B]"
            >
              Explore Capabilities
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="v-link-hover v-button-text inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-white hover:border-[#D8F05E] hover:text-[#D8F05E]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
