import type { Lead, Project, ScoreReason, ScoreTier } from "@/types/database";

export interface ScoreInput {
  budget_min?: number | null;
  budget_max?: number | null;
  budget_display?: string | null;
  purchase_timeline?: string | null;
  preferred_location?: string | null;
  property_type?: string | null;
  phone?: string | null;
  email?: string | null;
  stage?: Lead["stage"];
  ai_summary?: string | null;
  messageCount?: number;
  hasAppointment?: boolean;
  hasCallSummary?: boolean;
}

export interface ScoreResult {
  score: number;
  tier: ScoreTier;
  reasons: ScoreReason[];
}

/**
 * Deterministic, rule-based lead scoring (0–100).
 *
 * Why deterministic instead of asking the LLM to invent a score?
 * 1. Reproducible and auditable — identical inputs always yield the exact same score.
 * 2. Explainable — sales agents see exact point breakdowns behind Hot / Warm / Cold.
 * 3. Safe — avoids LLM hallucinations or arbitrary score drift.
 *
 * Weight breakdown (100 points total):
 * - Budget compatibility with active projects: 0–30 pts
 * - Purchase timeline urgency:                 0–25 pts
 * - Location preference match:                 0–20 pts
 * - Engagement & qualification completeness:   0–25 pts
 */
export function calculateLeadScore(lead: ScoreInput, projects: Project[]): ScoreResult {
  const reasons: ScoreReason[] = [];

  // 1. BUDGET COMPATIBILITY (0–30 pts)
  let budgetPoints = 0;
  let budgetExplanation = "No budget shared yet — ask during qualification.";

  const bMin = lead.budget_min ?? lead.budget_max ?? null;
  const bMax = lead.budget_max ?? lead.budget_min ?? null;

  if (bMin != null && bMax != null && bMax > 0) {
    const overlapping = projects.filter(
      (p) => bMax >= p.min_price * 0.9 && bMin <= p.max_price * 1.1
    );
    const closestProject = projects.reduce<Project | null>((best, p) => {
      if (!best) return p;
      const dist = Math.abs((bMin + bMax) / 2 - (p.min_price + p.max_price) / 2);
      const bestDist = Math.abs((bMin + bMax) / 2 - (best.min_price + best.max_price) / 2);
      return dist < bestDist ? p : best;
    }, null);

    if (overlapping.length > 0) {
      budgetPoints = 30;
      budgetExplanation = `Budget aligns with ${overlapping.length} active project${overlapping.length > 1 ? "s" : ""} (${overlapping.map((p) => p.name).slice(0, 2).join(", ")}).`;
    } else if (closestProject) {
      budgetPoints = 15;
      budgetExplanation = `Budget is outside current project bands (closest: ${closestProject.name} at ${closestProject.price_display}).`;
    } else {
      budgetPoints = 18;
      budgetExplanation = `Budget provided (${lead.budget_display ?? "custom"}).`;
    }
  } else if (lead.budget_display) {
    budgetPoints = 12;
    budgetExplanation = `Approximate budget noted (${lead.budget_display}); confirm exact range.`;
  }

  reasons.push({
    factor: "Budget",
    points: budgetPoints,
    maxPoints: 30,
    explanation: budgetExplanation,
  });

  // 2. PURCHASE TIMELINE URGENCY (0–25 pts)
  let timelinePoints = 4;
  let timelineExplanation = "Timeline not confirmed yet.";
  const tl = (lead.purchase_timeline ?? "").toLowerCase();

  if (
    tl.includes("immediate") ||
    tl.includes("1 month") ||
    tl.includes("within 30") ||
    tl.includes("0-3") ||
    tl.includes("0–3") ||
    tl.includes("2 month") ||
    tl.includes("3 month") ||
    tl.includes("this quarter") ||
    tl.includes("urgent") ||
    tl.includes("asap")
  ) {
    timelinePoints = 25;
    timelineExplanation = `High urgency timeline: "${lead.purchase_timeline}" (within 3 months).`;
  } else if (
    tl.includes("3-6") ||
    tl.includes("3–6") ||
    tl.includes("4 month") ||
    tl.includes("5 month") ||
    tl.includes("6 month") ||
    tl.includes("this year") ||
    tl.includes("festive")
  ) {
    timelinePoints = 18;
    timelineExplanation = `Near-term buyer timeline: "${lead.purchase_timeline}" (3–6 months).`;
  } else if (tl.includes("6-12") || tl.includes("6–12") || tl.includes("9 month") || tl.includes("next year")) {
    timelinePoints = 10;
    timelineExplanation = `Medium-term timeline: "${lead.purchase_timeline}" (6–12 months).`;
  } else if (tl.length > 0) {
    timelinePoints = 6;
    timelineExplanation = `Exploratory timeline: "${lead.purchase_timeline}".`;
  }

  reasons.push({
    factor: "Timeline",
    points: timelinePoints,
    maxPoints: 25,
    explanation: timelineExplanation,
  });

  // 3. LOCATION PREFERENCE MATCH (0–20 pts)
  let locationPoints = 0;
  let locationExplanation = "No preferred location captured yet.";
  const prefLoc = (lead.preferred_location ?? "").toLowerCase().trim();

  if (prefLoc) {
    const exactMatches = projects.filter(
      (p) =>
        p.location.toLowerCase().includes(prefLoc) ||
        prefLoc.includes(p.location.toLowerCase().split(",")[0].trim()) ||
        p.name.toLowerCase().includes(prefLoc)
    );
    const cityMatches = projects.filter(
      (p) => p.city.toLowerCase().includes(prefLoc) || prefLoc.includes(p.city.toLowerCase())
    );

    if (exactMatches.length > 0) {
      locationPoints = 20;
      locationExplanation = `Preferred area matches ${exactMatches[0].name} (${exactMatches[0].location}).`;
    } else if (cityMatches.length > 0) {
      locationPoints = 15;
      locationExplanation = `Preferred city matches ${cityMatches.length} project${cityMatches.length > 1 ? "s" : ""} in ${cityMatches[0].city}.`;
    } else {
      locationPoints = 8;
      locationExplanation = `Prefers "${lead.preferred_location}" — outside primary project micro-markets.`;
    }
  }

  reasons.push({
    factor: "Location",
    points: locationPoints,
    maxPoints: 20,
    explanation: locationExplanation,
  });

  // 4. ENGAGEMENT & QUALIFICATION COMPLETENESS (0–25 pts)
  let engagementPoints = 0;
  const signals: string[] = [];

  if (lead.phone && lead.email) {
    engagementPoints += 5;
    signals.push("phone & email");
  } else if (lead.phone || lead.email) {
    engagementPoints += 3;
    signals.push("partial contact");
  }

  if (lead.property_type) {
    engagementPoints += 4;
    signals.push(lead.property_type);
  }

  if (lead.ai_summary) {
    engagementPoints += 4;
    signals.push("AI qualified");
  }

  if ((lead.messageCount ?? 0) >= 2) {
    engagementPoints += 4;
    signals.push(`${lead.messageCount} chat msgs`);
  }

  if (lead.hasCallSummary) {
    engagementPoints += 4;
    signals.push("call summary");
  }

  if (lead.hasAppointment || lead.stage === "Visit" || lead.stage === "Booked") {
    engagementPoints += 8;
    signals.push(lead.stage === "Booked" ? "booked stage" : "site visit intent");
  }

  engagementPoints = Math.min(25, engagementPoints);

  const engagementExplanation =
    signals.length > 0
      ? `Profile signals: ${signals.join(", ")}.`
      : "Minimal engagement signals recorded so far.";

  reasons.push({
    factor: "Engagement",
    points: engagementPoints,
    maxPoints: 25,
    explanation: engagementExplanation,
  });

  const score = Math.max(0, Math.min(100, budgetPoints + timelinePoints + locationPoints + engagementPoints));

  // Clear, transparent tier thresholds
  let tier: ScoreTier = "Cold";
  if (score >= 70) tier = "Hot";
  else if (score >= 42) tier = "Warm";

  return { score, tier, reasons };
}
