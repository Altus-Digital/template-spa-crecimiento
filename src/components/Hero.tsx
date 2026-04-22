import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Hero() {
  const { business, contact } = siteConfig;

  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />

      <div className="relative max-w-4xl mx-auto px-6 py-28 text-center text-white">
        <p className="eyebrow text-white/70 mb-6">{business.serviceType}</p>
        <h1 className="font-display font-light text-5xl sm:text-6xl md:text-7xl leading-[1.08] tracking-ritual mb-8 italic">
          {business.tagline}
        </h1>
        <p className="max-w-xl mx-auto text-white/85 text-base md:text-lg font-light leading-relaxed mb-12">
          {business.shortDescription}
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, quisiera reservar un ritual.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-surface-alt hover:bg-surface text-brand text-xs font-light uppercase tracking-kicker transition-colors duration-700"
          >
            Reservar ritual
          </a>
          <Link
            to="/rituales"
            className="px-8 py-4 border border-white/40 hover:border-white hover:bg-white/5 text-white text-xs font-light uppercase tracking-kicker transition-all duration-700 inline-flex items-center gap-3"
          >
            Explora los rituales
            <Icon name="arrow" className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 text-[10px] uppercase tracking-[0.3em] font-light">
        <span className="block text-center mb-2">Pausa. Respira.</span>
        <div className="h-10 w-px bg-white/40 mx-auto" />
      </div>
    </section>
  );
}
