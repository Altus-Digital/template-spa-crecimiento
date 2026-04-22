import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function WhatsAppFloat() {
  const { contact } = siteConfig;
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, quisiera reservar un ritual.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-brand hover:bg-brand-dark text-surface-alt rounded-full shadow-xl shadow-black/15 flex items-center justify-center transition-all duration-700 hover:scale-[1.02]"
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="whatsapp" className="w-6 h-6" />
    </a>
  );
}
