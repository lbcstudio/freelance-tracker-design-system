export const PROJECT_COLORS = ["mint", "cyan", "blue", "violet", "pink", "coral", "amber", "lime"] as const;
export type ProjectColor = (typeof PROJECT_COLORS)[number];

/** Choose once at creation; edits must retain the persisted project color. */
export function randomProjectColor(random = Math.random): ProjectColor {
  return PROJECT_COLORS[Math.min(PROJECT_COLORS.length - 1, Math.max(0, Math.floor(random() * PROJECT_COLORS.length)))] ?? "mint";
}