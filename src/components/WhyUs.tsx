import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

export function WhyUs() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <section className="py-24 md:py-32 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">Por qué Sálaa</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Pausa. Respira.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-10 md:gap-14">
          {siteConfig.whyUs.map((item, i) => (
            <div key={item.title} className={`flex gap-6 reveal reveal-delay-${(i % 4) + 1} ${inView ? "reveal-in" : ""}`}>
              <div className="w-12 h-12 shrink-0 rounded-full bg-surface-alt text-brand flex items-center justify-center border border-brand/10">
                <Icon name={item.icon} className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-light italic text-xl text-brand mb-2 tracking-ritual">{item.title}</h3>
                <p className="text-sm text-ink-muted font-light leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
