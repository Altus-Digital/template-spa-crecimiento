import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function GoogleReviewsBadge() {
  const { googleReviews } = siteConfig;
  if (!googleReviews) return null;
  const { rating, reviewCount, profileUrl } = googleReviews;

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-4 px-6 py-4 bg-surface-alt border border-ink/10 hover:border-brand/30 transition-all duration-700 group"
    >
      <div className="flex items-center gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon key={i} name="star" className="w-3.5 h-3.5" />
        ))}
      </div>
      <div className="h-8 w-px bg-ink/10" />
      <div>
        <p className="font-display font-light italic text-lg text-brand tracking-ritual tabular-nums leading-none">
          {rating.toFixed(1)}
          <span className="text-ink-muted text-sm not-italic">/5</span>
        </p>
        <p className="eyebrow mt-1">{reviewCount}+ reseñas Google</p>
      </div>
    </a>
  );
}
