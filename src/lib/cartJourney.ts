export type JourneyMode = "before" | "after";
export type JourneyStage = "search" | "product" | "cart";

export function advanceCartJourney(mode: JourneyMode, stage: JourneyStage): JourneyStage {
  if (stage === "cart") return "cart";
  if (mode === "before" && stage === "search") return "product";
  return "cart";
}