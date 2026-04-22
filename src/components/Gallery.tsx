import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

export function Gallery() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  if (!siteConfig.gallery.length) return null;
  return (
    <section id="galeria" className="py-24 md:py-32 bg-surface-alt">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="eyebrow mb-5">El santuario</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Un vistazo
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {siteConfig.gallery.map((src, i) => (
            <a
              key={i}
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-surface"
            >
              <img
                src={src}
                loading="lazy"
                alt=""
                className="w-full h-full object-cover img-ritual"
              />
              <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/10 transition-colors duration-1000" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
