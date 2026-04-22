import { useEffect } from "react";
import { siteConfig } from "@/site.config";

/**
 * Inyecta JSON-LD DaySpa (Schema.org).
 */
export function SchemaOrg() {
  useEffect(() => {
    const { business, contact, hours, social, testimonials, rituals, siteUrl } = siteConfig;

    const avgRating =
      testimonials.reduce((s, t) => s + t.rating, 0) / Math.max(testimonials.length, 1);

    const daysMap: Record<string, string> = {
      "lun - vie": "Mo-Fr",
      "sábado": "Sa",
      "domingo": "Su",
    };

    const openingHours = hours
      .filter((h) => !/cerrado/i.test(h.hours))
      .map((h) => {
        const key = h.label.toLowerCase().trim();
        const day = daysMap[key] ?? h.label;
        const [from, to] = h.hours.split(/[-–]/).map((s) => s.trim());
        return `${day} ${parseTime(from)}-${parseTime(to)}`;
      });

    const amenities = rituals
      .flatMap((c) => c.items.map((i) => i.name))
      .slice(0, 12)
      .map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true }));

    const data = {
      "@context": "https://schema.org",
      "@type": "DaySpa",
      name: business.name,
      description: business.shortDescription,
      priceRange: business.priceRange,
      address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: "MX" },
      telephone: contact.phone,
      email: contact.email,
      url: siteUrl || (typeof window !== "undefined" ? window.location.origin : ""),
      openingHours,
      sameAs: Object.values(social).filter(Boolean),
      amenityFeature: amenities,
      aggregateRating: testimonials.length
        ? { "@type": "AggregateRating", ratingValue: avgRating.toFixed(1), reviewCount: testimonials.length }
        : undefined,
    };

    const id = "schema-org-ld";
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  }, []);

  return null;
}

function parseTime(s: string) {
  if (!s) return "";
  const m = s.match(/(\d{1,2}):?(\d{0,2})\s*(AM|PM)?/i);
  if (!m) return s;
  let h = parseInt(m[1], 10);
  const min = m[2] ? m[2].padStart(2, "0") : "00";
  const ampm = (m[3] || "").toUpperCase();
  if (ampm === "PM" && h < 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}
