import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Footer({
  onOpenPrivacy,
  onOpenTerms,
}: {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}) {
  const { business, contact, social } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-surface-alt/60 py-14">
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-surface-alt/10 text-xs font-light">
          <div>
            <p className="eyebrow text-surface-alt/80 mb-2">Cancelación</p>
            <p className="leading-relaxed">24hrs antes sin costo · Menos de 24hrs 50% · No-show 100%</p>
          </div>
          <div>
            <p className="eyebrow text-surface-alt/80 mb-2">Depósito</p>
            <p className="leading-relaxed">50% rituales signature · 30% tratamientos individuales</p>
          </div>
          <div>
            <p className="eyebrow text-surface-alt/80 mb-2">Llegada</p>
            <p className="leading-relaxed">15 minutos antes · Celulares en silencio · Edad mínima 16</p>
          </div>
          <div>
            <p className="eyebrow text-surface-alt/80 mb-2">Prenatal</p>
            <p className="leading-relaxed">2do y 3er trimestre con autorización médica · Cuestionario 1a cita</p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 text-xs font-light pb-10 border-b border-surface-alt/10">
          <div>
            <p className="font-display italic text-lg text-surface-alt tracking-ritual mb-3">
              {business.name}
            </p>
            <p className="leading-relaxed">{business.tagline}</p>
          </div>
          <div>
            <p className="eyebrow text-surface-alt/80 mb-3">Navegación</p>
            <ul className="space-y-2">
              <li><Link to="/rituales" className="hover:text-surface-alt transition-colors">Rituales</Link></li>
              <li><Link to="/nosotros" className="hover:text-surface-alt transition-colors">Terapeutas</Link></li>
              <li><Link to="/journal" className="hover:text-surface-alt transition-colors">Journal</Link></li>
              <li><Link to="/contacto" className="hover:text-surface-alt transition-colors">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-surface-alt/80 mb-3">Contacto</p>
            <ul className="space-y-2">
              <li><a href={`tel:${contact.phone}`} className="hover:text-surface-alt transition-colors">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="hover:text-surface-alt transition-colors">{contact.email}</a></li>
              <li className="leading-relaxed">{contact.address}</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-surface-alt/80 mb-3">Síguenos</p>
            <div className="flex items-center gap-4">
              {social.facebook && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-surface-alt transition-colors">
                  <Icon name="facebook" className="w-4 h-4" />
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-surface-alt transition-colors">
                  <Icon name="instagram" className="w-4 h-4" />
                </a>
              )}
              {social.tiktok && (
                <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-surface-alt transition-colors">
                  <Icon name="tiktok" className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-light">
          <p>© {year} {business.name}</p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenPrivacy} className="hover:text-surface-alt transition-colors">Aviso de privacidad</button>
            <span className="text-surface-alt/20">·</span>
            <button onClick={onOpenTerms} className="hover:text-surface-alt transition-colors">Términos</button>
            <span className="text-surface-alt/20">·</span>
            <a href="https://altumdigital.mx" className="hover:text-surface-alt transition-colors">Altum Digital</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
