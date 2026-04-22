import { useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Contact() {
  const { contact, business, booking } = siteConfig;
  const [form, setForm] = useState({ name: "", phone: "", ritual: "", date: "", notes: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Hola ${business.name}, quisiera reservar un ritual.%0A%0A` +
      `Nombre: ${form.name}%0A` +
      `Teléfono: ${form.phone}%0A` +
      `Ritual: ${form.ritual}%0A` +
      `Fecha preferida: ${form.date}%0A` +
      (form.notes ? `Notas: ${form.notes}` : "");
    window.open(`https://wa.me/${contact.whatsapp}?text=${msg}`, "_blank");
  }

  const input = "w-full bg-transparent border-0 border-b border-ink/20 px-0 py-3 text-sm font-light text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-brand transition-colors";
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section id="reservar" className="py-24 md:py-32 bg-brand text-surface-alt">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="eyebrow text-surface-alt/60 mb-5">Reserva</p>
            <h2 className="font-display font-light italic text-4xl md:text-5xl mb-6 tracking-ritual leading-tight">
              Regresa a ti
            </h2>
            <p className="text-surface-alt/80 font-light leading-relaxed mb-10">
              {booking.policyText}
            </p>

            <div className="space-y-4">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-5 border border-surface-alt/15 hover:border-surface-alt/30 transition-colors duration-700"
              >
                <div className="w-10 h-10 rounded-full bg-surface-alt/10 text-surface-alt flex items-center justify-center">
                  <Icon name="whatsapp" className="w-4 h-4" />
                </div>
                <div>
                  <p className="eyebrow text-surface-alt/60">WhatsApp</p>
                  <p className="font-light mt-1">{contact.whatsappDisplay}</p>
                </div>
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-5 p-5 border border-surface-alt/15 hover:border-surface-alt/30 transition-colors duration-700"
              >
                <div className="w-10 h-10 rounded-full bg-surface-alt/10 text-surface-alt flex items-center justify-center">
                  <Icon name="phone" className="w-4 h-4" />
                </div>
                <div>
                  <p className="eyebrow text-surface-alt/60">Llámanos</p>
                  <p className="font-light mt-1">{contact.phone}</p>
                </div>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-surface-alt text-ink p-10">
            <h3 className="font-display font-light italic text-2xl text-brand mb-8 tracking-ritual">
              Solicitar ritual
            </h3>
            <div className="space-y-6">
              <input required placeholder="Tu nombre" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
              <input required placeholder="Teléfono / WhatsApp" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} className={input} />
              <input placeholder="Ritual que te interesa" value={form.ritual}
                onChange={(e) => setForm({ ...form, ritual: e.target.value })} className={input} />
              <input type="date" min={today} value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })} className={input} />
              <textarea placeholder="Alergias, áreas a evitar, notas… (opcional)" value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3}
                className={input + " resize-none"} />
              <button type="submit"
                className="w-full px-6 py-4 bg-brand hover:bg-brand-dark text-surface-alt text-xs font-light uppercase tracking-kicker transition-colors duration-700 inline-flex items-center justify-center gap-3">
                <Icon name="whatsapp" className="w-4 h-4" />
                Enviar por WhatsApp
              </button>
              <p className="text-xs text-ink-muted text-center font-light">
                Confirmamos disponibilidad en minutos.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
