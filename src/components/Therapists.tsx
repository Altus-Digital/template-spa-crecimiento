import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

export function Therapists() {
  const { therapists } = siteConfig;
  const { ref, inView } = useReveal<HTMLDivElement>();

  if (!therapists?.length) return null;

  return (
    <section id="terapeutas" className="py-24 md:py-32 bg-surface-alt">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <p className="eyebrow mb-5">Nuestras manos</p>
          <h2 className="font-display font-light text-4xl md:text-5xl text-brand italic tracking-ritual mb-5 leading-tight">
            Cuatro terapeutas. Un santuario.
          </h2>
          <p className="text-ink-muted font-light leading-relaxed">
            Formadas en Kerala, London, Bali y escuelas mexicanas. Cada una con su particular manera de escuchar al cuerpo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {therapists.map((t, i) => (
            <div key={t.name} className={`text-center reveal reveal-delay-${(i % 4) + 1} ${inView ? "reveal-in" : ""}`}>
              <div className="aspect-[3/4] mb-6 overflow-hidden">
                <img src={t.photoUrl} alt={t.name} className="w-full h-full object-cover img-ritual" />
              </div>
              <p className="eyebrow mb-2">{t.title}</p>
              <h3 className="font-display font-light italic text-2xl text-brand tracking-ritual mb-1">
                {t.name}
              </h3>
              <p className="text-xs text-ink-muted font-light mb-3">{t.years} años</p>
              <p className="text-xs text-ink-muted font-light leading-relaxed mb-2">
                {t.specialties.join(" · ")}
              </p>
              <p className="text-xs text-ink-muted font-light italic leading-relaxed mb-4">
                {t.certifications}
              </p>
              {t.instagram && (
                <a
                  href={`https://instagram.com/${t.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-brand transition-colors duration-500"
                >
                  <Icon name="instagram" className="w-3.5 h-3.5" />
                  {t.instagram}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
