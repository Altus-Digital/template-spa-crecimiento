import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

const links = [
  { to: "/rituales", label: "Rituales" },
  { to: "/nosotros", label: "Terapeutas" },
  { to: "/journal", label: "Journal" },
  { to: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const solid = scrolled || !isHome;
  const linkColor = solid ? "text-ink hover:text-brand" : "text-white/90 hover:text-white";
  const brandColor = solid ? "text-brand" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        solid ? "bg-surface/90 backdrop-blur border-b border-black/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className={`flex items-center gap-2 font-display font-light text-xl tracking-ritual transition-colors ${brandColor}`}>
          {siteConfig.business.logoUrl ? (
            <img src={siteConfig.business.logoUrl} alt={siteConfig.business.name} className="h-9" />
          ) : (
            <span className="italic">{siteConfig.business.name}</span>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-xs font-light uppercase tracking-kicker transition-colors duration-500 ${linkColor} ${
                  isActive ? "border-b border-current pb-0.5" : ""
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className={`text-xs font-light uppercase tracking-kicker transition-colors duration-500 inline-flex items-center gap-2 ${linkColor}`}
          >
            <Icon name="phone" className="w-3.5 h-3.5" />
            Llamar
          </a>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hola, quisiera reservar un ritual.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-surface-alt text-xs font-light uppercase tracking-kicker transition-all duration-500"
          >
            Reservar ritual
          </a>
        </nav>

        <button
          className={`md:hidden p-2 transition-colors ${solid ? "text-ink" : "text-white"}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <Icon name={open ? "close" : "menu"} className="w-6 h-6" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-surface-alt border-t border-black/5 px-6 py-5 space-y-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block text-xs font-light uppercase tracking-kicker text-ink"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="block text-xs uppercase tracking-kicker text-ink"
          >
            Llamar
          </a>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center px-5 py-3 bg-brand text-surface-alt text-xs uppercase tracking-kicker"
          >
            Reservar ritual
          </a>
        </div>
      )}
    </header>
  );
}
