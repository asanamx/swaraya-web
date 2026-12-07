'use client';

/**
 * ThemeToggle · conmutador discreto «Noche / Día».
 * Cambia <html data-theme> y recuerda la elección en la cookie «tema»
 * (un año). El valor inicial lo pone el script de <head> en layout.js.
 */
import { useEffect, useState } from 'react';

const OPCIONES = [['noche', 'Noche'], ['dia', 'Día']];

export default function ThemeToggle({ className = '' }) {
  const [tema, setTema] = useState(null);

  useEffect(() => {
    setTema(document.documentElement.getAttribute('data-theme') || 'noche');
  }, []);

  const elegir = (t) => {
    document.documentElement.setAttribute('data-theme', t);
    document.cookie = `tema=${t}; path=/; max-age=31536000; samesite=lax`;
    setTema(t);
  };

  return (
    <div className={`tema-sw ${className}`} role="group" aria-label="Tema de color" data-testid="theme-toggle">
      {OPCIONES.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={tema === v} onClick={() => elegir(v)} data-testid={`theme-${v}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
