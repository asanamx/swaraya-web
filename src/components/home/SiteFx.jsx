'use client';
/**
 * SiteFx · acabados globales del home, discretos y solo donde suman.
 *  1. Entrada escalonada: los bloques de cada sección (.sx-in > *) suben 16 px
 *     y aparecen uno tras otro al entrar en pantalla. Solo ≥761 px y sin
 *     prefers-reduced-motion. Lo que ya está visible al cargar no se oculta.
 *  2. Relleno por pasos en los botones lima (.fx-wipe, --wipe = color final):
 *     barre de izquierda a derecha en 4 saltos. Solo con cursor (hover) y ≥761 px.
 */
import { useEffect } from 'react';

const CSS = `
@media (min-width:761px) and (prefers-reduced-motion:no-preference){
  [data-fx-sr] .fx-sr{opacity:0;transform:translateY(16px)}
  [data-fx-sr] .fx-sr.fx-in{opacity:1;transform:none;transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--fx-i,0) * 110ms)}
}
@media (hover:hover) and (min-width:761px) and (prefers-reduced-motion:no-preference){
  html .fx-wipe.fx-wipe.fx-wipe{background-image:linear-gradient(var(--wipe),var(--wipe));background-repeat:no-repeat;background-position:left center;background-size:0% 100%;background-color:var(--signal);transition:background-size .26s steps(4,end)}
  html .fx-wipe.fx-wipe.fx-wipe:hover{background-color:var(--signal);background-size:100% 100%}
}
`;

export default function SiteFx() {
  useEffect(() => {
    const ok = window.matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)').matches;
    const root = document.querySelector('.home-bits');
    if (!ok || !root || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });

    const vh = window.innerHeight;
    root.querySelectorAll('section.sx .sx-in').forEach((wrap) => {
      Array.from(wrap.children).forEach((el, i) => {
        if (el.tagName === 'STYLE') return;
        if (el.getBoundingClientRect().top < vh * 0.88) return; // ya visible: no se toca
        el.classList.add('fx-sr');
        el.style.setProperty('--fx-i', String(Math.min(i, 4)));
        io.observe(el);
      });
    });
    root.setAttribute('data-fx-sr', '');
    return () => io.disconnect();
  }, []);

  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
