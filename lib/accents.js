/**
 * Per-service accent theming. Each service has an `accent` key; this maps it to
 * a set of literal Tailwind classes (literal so they survive purge) used to give
 * each service page its own distinct color identity.
 */
export const accents = {
  blue: {
    text: "text-brand-300",
    grad: "from-brand-500 to-accent-500",
    gradText: "from-brand-400 to-accent-400",
    blob: "bg-brand-600/30",
    ring: "ring-brand-400/30",
    chipBg: "bg-brand-500/15",
    glow: "shadow-[0_0_50px_-10px_rgba(37,99,235,0.6)]",
    border: "border-brand-400/30",
  },
  violet: {
    text: "text-violet-300",
    grad: "from-violet-500 to-brand-500",
    gradText: "from-violet-400 to-brand-400",
    blob: "bg-violet-600/30",
    ring: "ring-violet-400/30",
    chipBg: "bg-violet-500/15",
    glow: "shadow-[0_0_50px_-10px_rgba(124,58,237,0.6)]",
    border: "border-violet-400/30",
  },
  cyan: {
    text: "text-accent-300",
    grad: "from-accent-500 to-brand-500",
    gradText: "from-accent-400 to-brand-400",
    blob: "bg-accent-500/30",
    ring: "ring-accent-400/30",
    chipBg: "bg-accent-500/15",
    glow: "shadow-[0_0_50px_-10px_rgba(34,211,238,0.6)]",
    border: "border-accent-400/30",
  },
  emerald: {
    text: "text-emerald-300",
    grad: "from-emerald-500 to-accent-500",
    gradText: "from-emerald-400 to-accent-400",
    blob: "bg-emerald-600/30",
    ring: "ring-emerald-400/30",
    chipBg: "bg-emerald-500/15",
    glow: "shadow-[0_0_50px_-10px_rgba(16,185,129,0.6)]",
    border: "border-emerald-400/30",
  },
  amber: {
    text: "text-amber-300",
    grad: "from-amber-500 to-rose-500",
    gradText: "from-amber-400 to-rose-400",
    blob: "bg-amber-600/30",
    ring: "ring-amber-400/30",
    chipBg: "bg-amber-500/15",
    glow: "shadow-[0_0_50px_-10px_rgba(245,158,11,0.55)]",
    border: "border-amber-400/30",
  },
  rose: {
    text: "text-rose-300",
    grad: "from-rose-500 to-violet-500",
    gradText: "from-rose-400 to-violet-400",
    blob: "bg-rose-600/30",
    ring: "ring-rose-400/30",
    chipBg: "bg-rose-500/15",
    glow: "shadow-[0_0_50px_-10px_rgba(244,63,94,0.55)]",
    border: "border-rose-400/30",
  },
};

export function getAccent(name) {
  return accents[name] ?? accents.blue;
}
