import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

function LogoOrName({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <span className="font-display font-bold text-ink text-lg md:text-xl tracking-tight text-center">
        {name}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all"
      loading="lazy"
    />
  );
}

/**
 * Brand partners strip. Anteriormente "Insurances" del template restaurante.
 * Mantiene el nombre del archivo para compat de imports existentes.
 */
export function Insurances() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { partners } = siteConfig;
  if (!partners?.length) return null;

  return (
    <section className="py-20 md:py-24 bg-surface">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-12 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Producto aliado</p>
          <h2 className="font-display font-light italic text-3xl md:text-4xl text-brand tracking-ritual leading-tight">
            Marcas impecables
          </h2>
          <p className="text-sm text-ink-muted font-light mt-3">
            Trabajamos solo con líneas que respetan el cuerpo: Omorovicza, Tata Harper, ESPA London.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {partners.map((p) => (
            <div key={p.name} className="flex items-center justify-center">
              <LogoOrName src={p.logoUrl} name={p.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Compat export
export { Insurances as Partners };
