import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Stats } from "@/components/Stats";
import { Timeline } from "@/components/Timeline";
import { WhyUs } from "@/components/WhyUs";
import { Chef } from "@/components/Chef";
import { Philosophy } from "@/components/Philosophy";
import { Gallery } from "@/components/Gallery";
import { Insurances } from "@/components/Insurances";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { Icon } from "@/components/Icon";

export function AboutPage() {
  const { business } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Sobre nosotros
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-5 tracking-tightest">
            {business.yearsExperience ?? 10} años llevando Yucatán a tu mesa
          </h1>
          <p className="text-slate-200 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            {business.shortDescription}
          </p>
          <div className="flex justify-center">
            <GoogleReviewsBadge />
          </div>
        </div>
      </section>

      <Philosophy />
      <Stats />
      <Timeline />
      <Chef />
      <WhyUs />
      <Insurances />
      <Gallery />

      {/* CTA */}
      <section className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-4 tracking-tightest">
            Ven a conocernos
          </h2>
          <p className="text-ink-muted mb-8">
            Nada cuenta la historia mejor que probarla. Reserva tu mesa y déjanos recibirte.
          </p>
          <Link
            to="/contacto"
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
          >
            Reservar mesa
            <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
