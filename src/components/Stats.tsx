import { siteConfig } from "@/site.config";
import { useCounter } from "@/hooks/useCounter";

function StatCard({ value, label, prefix, suffix, delay }: {
  value: number; label: string; prefix?: string; suffix?: string; delay: number;
}) {
  const { ref, value: animated } = useCounter(value, 1800 + delay);
  const hasDecimals = value % 1 !== 0;
  const formatted = animated.toLocaleString("es-MX", hasDecimals ? { minimumFractionDigits: 1, maximumFractionDigits: 1 } : undefined);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display font-light text-5xl md:text-6xl text-brand tracking-ritual italic tabular-nums">
        {prefix}{formatted}{suffix}
      </p>
      <p className="mt-4 eyebrow">{label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section className="py-24 md:py-32 bg-surface-alt">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-16">
          {siteConfig.stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}
