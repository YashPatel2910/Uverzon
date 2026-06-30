"use client";

import { useGsap } from "@/lib/useGsap";

function parse(value) {
  const str = String(value).trim();
  const match = str.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!match) return { prefix: "", num: 0, suffix: str, decimals: 0 };
  const numRaw = match[2].replace(/,/g, "");
  const decimals = numRaw.includes(".") ? numRaw.split(".")[1].length : 0;
  return {
    prefix: match[1] || "",
    num: parseFloat(numRaw),
    suffix: match[3] || "",
    decimals,
  };
}

/**
 * Count-up number driven by GSAP, triggered on scroll into view.
 * Accepts values like "5,400+", "97.8%", "$9,000", "12+".
 */
export default function Counter({ value, className = "" }) {
  const { prefix, num, suffix, decimals } = parse(value);

  const scope = useGsap(
    ({ gsap, reduced }) => {
      const el = scope.current.querySelector(".counter-num");
      const obj = { v: 0 };
      const format = (v) =>
        v.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });

      if (reduced) {
        el.textContent = format(num);
        return;
      }

      gsap.to(obj, {
        v: num,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = format(obj.v);
        },
        scrollTrigger: { trigger: scope.current, start: "top 90%" },
      });
    },
    [value]
  );

  return (
    <span ref={scope} className={className}>
      {prefix}
      <span className="counter-num">0</span>
      {suffix}
    </span>
  );
}
