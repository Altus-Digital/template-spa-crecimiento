import { useState } from "react";
import { siteConfig } from "@/site.config";

function BrandLogo({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <span className="font-display font-bold text-ink/60 text-xl md:text-2xl tracking-tight whitespace-nowrap">
        {name}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="h-10 md:h-12 w-auto object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all"
      loading="lazy"
    />
  );
}

/**
 * Press / Media logos strip.
 * Muestra publicaciones donde aparece Sálaa.
 */
export function Brands() {
  const { press } = siteConfig;
  if (!press?.length) return null;

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-6xl mx-auto px-6">
        <p className="eyebrow text-center mb-10">Hablan de nosotras</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {press.map((p) => (
            <div key={p.name} className="flex items-center justify-center">
              <BrandLogo src={p.logoUrl} name={p.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
