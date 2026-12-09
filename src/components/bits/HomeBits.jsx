'use client';

/**
 * HomeBits — home completo según «Swaraya Home Bits v3.dc.html».
 * Paso 8 v10: todas las secciones son componentes de /components/home; el
 * markup antiguo (HomeBitsMarkup.jsx) ya no se renderiza, solo se usa HOVER_CSS.
 * Origen: conversión literal del <x-dc> de la
 * referencia; la lógica (homeBitsLogic.js) es la clase Component portada tal
 * cual. Aquí solo se monta la instancia y se fuerza el render en setState.
 * Ajustes de sitio (rutas reales): ver ROUTES más abajo.
 */
import React, { useEffect, useReducer, useRef } from 'react';
import { HomeBitsLogic } from './homeBitsLogic';
import { HOVER_CSS } from './HomeBitsMarkup';
import SiteNav from '@/components/home/SiteNav';
import SiteFx from '@/components/home/SiteFx';
import Hero from '@/components/home/Hero';

import Arquitectura from '@/components/home/Arquitectura';
import Problema from '@/components/home/Problema';
import Destilacion from '@/components/home/Destilacion';
import Agentes from '@/components/home/Agentes';
import Metodo from '@/components/home/Metodo';
import Compromisos from '@/components/home/Compromisos';
import Panel from '@/components/home/Panel';
import Casos from '@/components/home/Casos';
import Logos from '@/components/home/Logos';
import Insights from '@/components/home/Insights';
import Contacto from '@/components/home/Contacto';
import SiteFooter from '@/components/home/SiteFooter';

// Estilos globales del <helmet> de la referencia, acotados a .home-bits.
const HELMET_CSS = `
.home-bits { line-height: normal; font-size: 16px; }
.home-bits a { color: #0d0f0e; text-decoration: none; border-bottom: 0; }
.home-bits a:hover { color: #6e6d6b; }
.home-bits :focus { outline: none; }
.home-bits :focus-visible { outline: 2px solid #0d0f0e; outline-offset: 2px; }
.home-bits [data-inv] :focus-visible { outline-color: #ffffff; }
.home-bits button, .home-bits input, .home-bits textarea { font-family: inherit; }
.home-bits input::placeholder, .home-bits textarea::placeholder { color: rgba(13,15,14,0.5); }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto !important; }
  .home-bits *, .home-bits *::before, .home-bits *::after { animation: none !important; transition: none !important; }
}
`;

export default function HomeBits() {
  const [, force] = useReducer((x) => x + 1, 0);
  const inst = useRef(null);
  if (!inst.current) {
    inst.current = new HomeBitsLogic({ mosaicColor: 'Lima saturado' });
    // Primer render idéntico en servidor y cliente; la preferencia real de
    // movimiento se lee al montar (evita desajustes de hidratación).
    inst.current.reduce = false;
  }

  useEffect(() => {
    const i = inst.current;
    i.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    i.scenes = [];
    i._onUpdate = force;
    i.componentDidMount();
    if (i.reduce) i.setState({ chat: 99 });
    force();
    return () => {
      i._onUpdate = null;
      i.componentWillUnmount();
      i.scenes = [];
    };
  }, []);


  return (
    <div className="home-bits" data-theme="dia">
      <style dangerouslySetInnerHTML={{ __html: HELMET_CSS + HOVER_CSS }} />
      <SiteFx />
      <SiteNav />
      <Hero />
      <Logos />
      <Arquitectura />
      <Problema />
      <Destilacion />
      <Agentes />
      <Metodo />
      <Compromisos />
      <Panel />
      {/* Iniciativas sale de la portada (quedan en el pie); en su lugar, Casos. */}
      <Casos />
      <Insights />
      <Contacto />
      <SiteFooter />
    </div>
  );
}
