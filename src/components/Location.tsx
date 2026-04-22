import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Location() {
  const { contact, hours } = siteConfig;
  return (
    <section id="ubicacion" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">Dónde encontrarnos</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            El santuario
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-2">
          <div className="bg-surface-alt overflow-hidden aspect-video md:aspect-auto">
            <iframe
              src={contact.googleMapsEmbed}
              className="w-full h-full min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del santuario"
            />
          </div>

          <div className="bg-surface-alt p-10 md:p-14 space-y-8">
            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-full bg-surface text-brand flex items-center justify-center border border-brand/10">
                <Icon name="map" className="w-4 h-4" />
              </div>
              <div>
                <p className="eyebrow mb-2">Dirección</p>
                <p className="text-ink font-light leading-relaxed">{contact.address}</p>
                <a
                  href={contact.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-kicker text-brand link-underline"
                >
                  Cómo llegar <Icon name="arrow" className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-full bg-surface text-brand flex items-center justify-center border border-brand/10">
                <Icon name="clock" className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="eyebrow mb-3">Horarios</p>
                <ul className="space-y-1.5 text-sm font-light">
                  {hours.map((h) => (
                    <li key={h.label} className="flex justify-between">
                      <span className="text-ink-muted">{h.label}</span>
                      <span className="text-ink">{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-full bg-surface text-brand flex items-center justify-center border border-brand/10">
                <Icon name="phone" className="w-4 h-4" />
              </div>
              <div>
                <p className="eyebrow mb-2">Teléfono</p>
                <a href={`tel:${contact.phone}`} className="text-ink font-light hover:text-brand transition-colors">
                  {contact.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-full bg-surface text-brand flex items-center justify-center border border-brand/10">
                <Icon name="mail" className="w-4 h-4" />
              </div>
              <div>
                <p className="eyebrow mb-2">Email</p>
                <a href={`mailto:${contact.email}`} className="text-ink font-light hover:text-brand transition-colors">
                  {contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
