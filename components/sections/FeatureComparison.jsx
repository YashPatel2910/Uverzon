import Link from "next/link";
import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

const COLS = [
  { key: "starter", name: "Starter" },
  { key: "premium", name: "Premium", popular: true },
  { key: "elite", name: "Elite" },
];

function Cell({ value }) {
  if (value === true)
    return <Icon name="check" className="mx-auto h-5 w-5 text-ink" />;
  if (value === false || value == null)
    return <span className="mx-auto block h-px w-3.5 bg-[var(--line-strong)]" />;
  return <span className="text-sm font-medium text-ink">{value}</span>;
}

/**
 * Plan feature comparison. `rows` = [{ feature, starter, premium, elite }].
 * Desktop = table, mobile = stacked cards. Editorial light styling.
 */
export default function FeatureComparison({ rows = [], plans = [] }) {
  const priceFor = (key) =>
    plans.find((p) => p.id === key || p.name?.toLowerCase() === key)?.price;

  return (
    <Reveal from="up">
      {/* Desktop / tablet table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[var(--line)] md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[var(--bg-soft)]">
              <th className="w-2/5 p-5 text-left text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
                Features
              </th>
              {COLS.map((c) => {
                const price = priceFor(c.key);
                return (
                  <th key={c.key} className={`p-5 text-center ${c.popular ? "bg-[var(--ink)]" : ""}`}>
                    <span className={`block font-display text-lg font-bold ${c.popular ? "text-white" : "text-ink"}`}>
                      {c.name}
                    </span>
                    {price != null && (
                      <span className={`mt-1 block text-sm ${c.popular ? "text-white/70" : "text-ink-3"}`}>
                        ${price.toLocaleString()}
                      </span>
                    )}
                    {c.popular && (
                      <span className="mt-2 inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">
                        Popular
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.feature} className="border-b border-[var(--line)]">
                <td className="p-5 text-sm text-ink-2">{row.feature}</td>
                {COLS.map((c) => (
                  <td key={c.key} className={`p-5 text-center ${c.popular ? "bg-[var(--bg-soft)]" : ""}`}>
                    <Cell value={row[c.key]} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-5" />
              {COLS.map((c) => (
                <td key={c.key} className={`p-5 ${c.popular ? "bg-[var(--bg-soft)]" : ""}`}>
                  <Link
                    href="/contact"
                    className={`${c.popular ? "btn btn-primary" : "btn btn-ghost"} w-full !min-h-[44px] !px-4 !text-sm`}
                  >
                    Choose {c.name}
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile stacked */}
      <div className="space-y-5 md:hidden">
        {COLS.map((c) => {
          const price = priceFor(c.key);
          return (
            <div key={c.key} className={`card ${c.popular ? "border-[var(--ink)]" : ""}`}>
              <div className="flex items-baseline justify-between">
                <span className="font-display text-xl font-bold text-ink">{c.name}</span>
                {price != null && (
                  <span className="font-display text-xl font-bold text-ink">
                    ${price.toLocaleString()}
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-2.5">
                {rows.map((row) => (
                  <li key={row.feature} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-ink-2">{row.feature}</span>
                    <span className="shrink-0">
                      <Cell value={row[c.key]} />
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-5 ${c.popular ? "btn btn-primary" : "btn btn-ghost"} w-full !text-sm`}
              >
                Choose {c.name}
              </Link>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
