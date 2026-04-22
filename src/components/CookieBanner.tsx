import { useEffect, useState } from "react";

const STORAGE_KEY = "salaa-cookie-consent-v1";

export function CookieBanner({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (!saved) {
      const t = setTimeout(() => setVisible(true), 700);
      return () => clearTimeout(t);
    }
  }, []);

  function accept(all: boolean) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ accepted: all, at: Date.now() }));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 sm:p-6 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto bg-surface-alt border border-ink/10 shadow-xl shadow-black/10 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div className="flex-1">
            <p className="font-display italic text-lg text-brand mb-2 tracking-ritual">
              Cookies esenciales
            </p>
            <p className="text-sm text-ink-muted font-light leading-relaxed">
              Usamos cookies para que el sitio funcione y para analítica básica.{" "}
              <button onClick={onOpenPrivacy} className="text-brand hover:underline">
                Aviso de privacidad
              </button>.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button onClick={() => accept(false)}
              className="px-4 py-2 text-xs uppercase tracking-kicker text-ink-muted hover:text-ink font-light transition-colors">
              Solo esenciales
            </button>
            <button onClick={() => accept(true)}
              className="px-5 py-2 bg-brand hover:bg-brand-dark text-surface-alt text-xs uppercase tracking-kicker font-light transition-colors duration-700">
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
