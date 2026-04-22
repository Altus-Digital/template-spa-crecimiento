import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

export function Timeline() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { timeline } = siteConfig;
  if (!timeline?.length) return null;

  return (
    <section className="py-24 md:py-32 bg-surface-alt">
      <div ref={ref} className={`max-w-4xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">11 años</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Nuestra historia
          </h2>
        </div>

        <div className="relative pl-10 md:pl-0">
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-ink/15" />
          <div className="space-y-16">
            {timeline.map((e, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={e.year}
                  className={`relative md:grid md:grid-cols-2 md:gap-16 ${isLeft ? "" : "md:[&>*:first-child]:col-start-2"}`}
                >
                  <div className={`${isLeft ? "md:text-right md:pr-10" : "md:col-start-2 md:pl-10"}`}>
                    <p className="eyebrow mb-2">{e.year}</p>
                    <h3 className="font-display font-light italic text-2xl text-brand tracking-ritual mb-3">
                      {e.title}
                    </h3>
                    <p className="text-sm text-ink-muted font-light leading-relaxed">{e.description}</p>
                  </div>
                  <div className="absolute left-3 md:left-1/2 top-2 w-2 h-2 -translate-x-1/2 rounded-full bg-brand" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
