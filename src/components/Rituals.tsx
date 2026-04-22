import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

const tagLabels: Record<string, string> = {
  signature: "Signature",
  popular: "Preferido",
  nuevo: "Nuevo",
  prenatal: "Prenatal",
  pareja: "Pareja",
  mensual: "Mensual",
};

/**
 * Rituals (sustituye a Menu).
 * - preview=true: solo muestra primera categoría como teaser en home.
 */
export function Rituals({ preview = false }: { preview?: boolean }) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { rituals, integrations } = siteConfig;

  const categories = preview ? rituals.slice(0, 1) : rituals;

  return (
    <section id="rituales" className="py-24 md:py-32 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <p className="eyebrow mb-5">Nuestros rituales</p>
          <h2 className="font-display font-light text-4xl md:text-5xl text-brand italic tracking-ritual mb-5 leading-tight">
            Rituales para el cuerpo y el alma
          </h2>
          <p className="text-ink-muted font-light leading-relaxed">
            Cada ritual es una pausa diseñada. No vendemos tratamientos. Diseñamos pausas.
          </p>
        </div>

        <div className="space-y-20">
          {categories.map((cat) => (
            <div key={cat.title}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-11 h-11 rounded-full bg-surface-alt text-brand flex items-center justify-center border border-brand/10">
                  <Icon name={cat.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-light italic text-3xl text-brand tracking-ritual">
                    {cat.title}
                  </h3>
                  {cat.description && (
                    <p className="text-sm text-ink-muted font-light mt-1">{cat.description}</p>
                  )}
                </div>
              </div>
              <div className="hairline mb-10" />
              <div className="grid md:grid-cols-2 gap-x-14 gap-y-10">
                {cat.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex items-baseline gap-4 mb-2">
                      <h4 className="font-display font-light italic text-xl text-brand flex-1 tracking-ritual">
                        {item.name}
                      </h4>
                      <span className="flex-shrink-0 font-light text-brand tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <p className="eyebrow text-ink-muted mb-3">{item.duration}</p>
                    <p className="text-sm text-ink-muted font-light leading-relaxed mb-3">{item.description}</p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="inline-block px-2.5 py-1 text-[10px] font-light uppercase tracking-kicker text-ink-muted border border-ink-muted/20"
                          >
                            {tagLabels[t] || t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center flex flex-wrap gap-5 justify-center">
          {preview && (
            <Link
              to="/rituales"
              className="inline-flex items-center gap-3 px-8 py-4 bg-surface-alt border border-brand/20 hover:border-brand text-brand text-xs font-light uppercase tracking-kicker transition-all duration-700"
            >
              Ver todos los rituales
              <Icon name="arrow" className="w-3.5 h-3.5" />
            </Link>
          )}
          <a
            href={integrations.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-brand hover:bg-brand-dark text-surface-alt text-xs font-light uppercase tracking-kicker transition-colors duration-700"
          >
            <Icon name="calendar" className="w-3.5 h-3.5" />
            Reserva tu pausa
          </a>
        </div>
      </div>
    </section>
  );
}
