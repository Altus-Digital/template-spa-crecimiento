import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Philosophy() {
  const { philosophy, integrations } = siteConfig;
  if (!philosophy) return null;

  return (
    <section id="filosofia" className="bg-surface-alt">
      <div className="grid md:grid-cols-2 min-h-[640px]">
        <div
          className="relative min-h-[380px] md:min-h-full"
          style={{
            backgroundImage: `url('${philosophy.imageUrl}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />

        <div className="flex items-center bg-surface px-8 md:px-20 py-24 md:py-32">
          <div className="max-w-md">
            <p className="eyebrow mb-6">{philosophy.eyebrow}</p>
            <h2 className="font-display text-4xl md:text-5xl text-brand leading-[1.1] tracking-ritual mb-8 italic font-light">
              {philosophy.title}
            </h2>
            <p className="text-ink font-light text-base md:text-[17px] leading-[1.85] mb-10">
              {philosophy.body}
            </p>
            <a
              href={integrations.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-brand hover:bg-brand-dark text-surface-alt text-xs font-light uppercase tracking-kicker transition-colors duration-700"
            >
              <Icon name="calendar" className="w-3.5 h-3.5" />
              {philosophy.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
