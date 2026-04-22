import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="py-24 md:py-32 bg-surface-alt">
      <div ref={ref} className={`max-w-3xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14">
          <p className="eyebrow mb-5">Preguntas</p>
          <h2 className="font-display font-light italic text-4xl md:text-5xl text-brand tracking-ritual leading-tight">
            Antes de reservar
          </h2>
        </div>

        <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
          {siteConfig.faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className={`font-display font-light italic text-xl tracking-ritual ${isOpen ? "text-brand" : "text-ink"}`}>
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-all duration-700 ${
                      isOpen ? "bg-brand text-surface-alt rotate-45" : "bg-surface text-ink-muted"
                    }`}
                    aria-hidden
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-700 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-ink-muted font-light leading-relaxed pr-12">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
