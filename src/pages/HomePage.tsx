import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Stats } from "@/components/Stats";
import { Brands } from "@/components/Brands";
import { WhyUs } from "@/components/WhyUs";
import { Menu } from "@/components/Menu";
import { Chef } from "@/components/Chef";
import { Insurances } from "@/components/Insurances";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";

export function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Stats />
      <Brands />
      <WhyUs />
      <Menu preview />
      <Chef />
      <Insurances />
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-4">
          <p className="text-ink-muted text-sm uppercase tracking-wider font-semibold">
            Respaldados por nuestros comensales
          </p>
          <GoogleReviewsBadge />
        </div>
      </section>
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
