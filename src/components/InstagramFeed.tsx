import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

/**
 * Instagram feed (stub visual). En producción conectar Graph API
 * o usar embed de Instagram con `integrations.social.instagramEmbedId`.
 */
export function InstagramFeed() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { integrations, gallery } = siteConfig;
  const handle = integrations.social.instagram;

  // Mostramos 6 imágenes de la galería como stub.
  const posts = gallery.slice(0, 6);

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14">
          <p className="eyebrow mb-4">Instagram</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight mb-4">
            Síguenos en {handle}
          </h2>
          <p className="text-ink-muted font-light text-sm max-w-md mx-auto">
            Momentos del santuario, rituales nuevos y el calendario de Full Moon.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {posts.map((src, i) => (
            <a
              key={i}
              href={`https://instagram.com/${handle.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-surface-alt"
            >
              <img src={src} loading="lazy" alt="" className="w-full h-full object-cover img-ritual" />
              <div className="absolute inset-0 flex items-center justify-center bg-brand/0 group-hover:bg-brand/40 transition-colors duration-700">
                <Icon name="instagram" className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={`https://instagram.com/${handle.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-kicker text-brand link-underline"
          >
            <Icon name="instagram" className="w-3.5 h-3.5" />
            Ver más en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
