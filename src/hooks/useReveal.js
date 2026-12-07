'use client';

/**
 * useReveal · único disparador de entradas del sitio (v10).
 * IntersectionObserver con threshold .3, una sola vez. Con
 * prefers-reduced-motion devuelve `true` al montar (estado final directo).
 * Devuelve [ref, shown]; pinta data-rv="in" en el nodo para el CSS de
 * globals.css (.rv-l, .rv-stroke, .rv-bit, .rv-cota).
 */
import { useEffect, useRef, useState } from 'react';

export default function useReveal({ threshold = 0.3 } = {}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown];
}
