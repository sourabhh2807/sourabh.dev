/* Metrics bar — DESIGN_SPEC.md §4 "Updated values". Replaced the old
   "100% Uptime / 1 Year / ∞ Coffee" trio with concrete numbers per spec.
   Numeric value is parsed for the count-up animation; suffix is what
   stays static (e.g. "+", "%"). */

export type Metric = {
  /** Final display string, used as fallback when JS is off. */
  value: string;
  /** Number to count up to. */
  number: number;
  /** Static suffix appended after the count-up (e.g. "+", "%"). */
  suffix?: string;
  /** Decimals to render during the count-up (matches final value). */
  decimals?: number;
  /** Uppercase label, mono. */
  label: string;
};

export const metrics: Metric[] = [
  { value: "6+", number: 6, suffix: "+", label: "Production Projects" },
  { value: "24", number: 24, label: "Deploys This Month" },
  {
    value: "99.97%",
    number: 99.97,
    suffix: "%",
    decimals: 2,
    label: "Homelab Uptime",
  },
  { value: "12", number: 12, label: "Open Source Commits" },
];
