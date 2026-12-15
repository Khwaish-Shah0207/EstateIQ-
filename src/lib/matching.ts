import type { Lead, Project, ProjectMatch } from "@/types/database";

/**
 * Matches a lead against active real estate projects using budget overlap,
 * location alignment, and property type preference.
 */
export function matchProjectsForLead(
  lead: Pick<
    Lead,
    "budget_min" | "budget_max" | "preferred_location" | "property_type" | "preferred_project_id"
  >,
  projects: Project[]
): ProjectMatch[] {
  const bMin = lead.budget_min ?? lead.budget_max ?? null;
  const bMax = lead.budget_max ?? lead.budget_min ?? null;
  const prefLoc = (lead.preferred_location ?? "").toLowerCase().trim();
  const prefType = (lead.property_type ?? "").toLowerCase().trim();

  const scored = projects.map<ProjectMatch>((project) => {
    let points = 0;
    const reasons: string[] = [];

    // Direct preference bonus
    if (lead.preferred_project_id === project.id) {
      points += 20;
      reasons.push("Explicitly selected as preferred project");
    }

    // Budget compatibility (up to 40 pts)
    if (bMin != null && bMax != null && bMax > 0) {
      if (bMax >= project.min_price && bMin <= project.max_price) {
        points += 40;
        reasons.push(`Budget fits comfortably inside ${project.price_display}`);
      } else if (bMax >= project.min_price * 0.85 && bMin <= project.max_price * 1.15) {
        points += 25;
        reasons.push(`Within 15% of ${project.price_display} range`);
      } else {
        reasons.push(`Outside lead budget (${project.price_display})`);
      }
    } else {
      points += 10;
      reasons.push("Budget not yet specified — showing inventory options");
    }

    // Location match (up to 25 pts)
    if (prefLoc) {
      const pLoc = project.location.toLowerCase();
      const pCity = project.city.toLowerCase();
      if (pLoc.includes(prefLoc) || prefLoc.includes(pLoc.split(",")[0].trim())) {
        points += 25;
        reasons.push(`Direct location match in ${project.location}`);
      } else if (pCity.includes(prefLoc) || prefLoc.includes(pCity)) {
        points += 16;
        reasons.push(`Same city (${project.city})`);
      }
    }

    // Property type match (up to 15 pts)
    if (prefType) {
      const matchedType = project.property_types.find((t) => {
        const lower = t.toLowerCase();
        return lower.includes(prefType) || prefType.includes(lower);
      });
      if (matchedType) {
        points += 15;
        reasons.push(`Offers ${matchedType}`);
      }
    }

    // Inventory availability check
    if (project.available_units > 0) {
      reasons.push(`${project.available_units} units currently available`);
    }

    return {
      project,
      matchPercent: Math.min(100, Math.round(points)),
      reasons,
    };
  });

  return scored.sort((a, b) => b.matchPercent - a.matchPercent);
}
