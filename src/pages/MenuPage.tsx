import { siteConfig } from "@/site.config";
import { Icon } from "@/components/Icon";
import { Menu } from "@/components/Menu";
import { Process } from "@/components/Process";

export function MenuPage() {
  const { menu, contact, business } = siteConfig;

  return (
    <>
      {/* Hero de menú */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Carta completa
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4 tracking-tightest">
            Nuestra carta
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto mb-8">
            {business.cuisineType}. Ingredientes locales, recetas tradicionales y platos estacionales.
          </p>

          {/* Acciones rápidas */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {contact.menuPdfUrl && (
              <a
                href={contact.menuPdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 bg-white text-brand font-semibold rounded-xl shadow-lg"
              >
                <Icon name="download" className="w-4 h-4" />
                Descargar carta PDF
              </a>
            )}
            <a
              href={
                contact.opentableUrl ??
                `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría hacer una reserva.")}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
            >
              <Icon name="calendar" className="w-4 h-4" />
              Reservar mesa
            </a>
          </div>
        </div>
      </section>

      {/* Navegación por anclas a las categorías */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {menu.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <Icon name={cat.icon} className="w-4 h-4" />
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Menu />
      <Process />

      {/* CTA final */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 tracking-tightest">
            ¿Listo para reservar?
          </h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Confirmamos tu mesa en minutos. Te esperamos con el aroma de la cochinita recién salida del pib.
          </p>
          <a
            href={
              contact.opentableUrl ??
              `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría hacer una reserva.")}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
          >
            <Icon name="calendar" className="w-4 h-4" />
            Reservar ahora
          </a>
        </div>
      </section>
    </>
  );
}
