import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

export function Process() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { bookingSteps } = siteConfig;
  if (!bookingSteps?.length) return null;

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">Reservar</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Cuatro pasos
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {bookingSteps.map((s, i) => (
            <div key={s.title} className={`reveal reveal-delay-${(i % 4) + 1} ${inView ? "reveal-in" : ""}`}>
              <p className="font-display font-light italic text-4xl text-accent tracking-ritual mb-4 tabular-nums">
                0{i + 1}
              </p>
              <h3 className="font-display font-light italic text-xl text-brand mb-3 tracking-ritual">
                {s.title}
              </h3>
              <p className="text-sm text-ink-muted font-light leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
