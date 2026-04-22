import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

export function Testimonials() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  if (!siteConfig.testimonials.length) return null;
  return (
    <section className="py-24 md:py-32 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">Han regresado</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Voces del santuario
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((t, i) => (
            <div key={t.name} className={`bg-surface-alt p-10 flex flex-col reveal reveal-delay-${(i % 4) + 1} ${inView ? "reveal-in" : ""}`}>
              <div className="flex gap-1 text-accent mb-5">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Icon key={k} name="star" className="w-3.5 h-3.5" />
                ))}
              </div>
              <p className="font-display italic font-light text-xl text-ink leading-relaxed mb-8 flex-1">
                "{t.text}"
              </p>
              <div className="hairline mb-5" />
              <div>
                <p className="text-sm text-brand font-light tracking-wide">{t.name}</p>
                {t.source && <p className="eyebrow mt-1">vía {t.source}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
