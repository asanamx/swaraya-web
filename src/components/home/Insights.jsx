'use client';

/**
 * Insights · v10 · día. Tres artículos recientes (Sanity) con portada
 * generada: rejilla de bits 10×6 determinista por slug (sin fotos de stock).
 */
import { useEffect, useState } from 'react';
import { Folio, Kicker } from '@/components/brand';
import RevealTitle from '@/components/brand/RevealTitle';
import { getRecentPosts } from '@/lib/sanity';
import BitCover from '@/components/brand/BitCover';
import PostCover from '@/components/brand/PostCover';

const SITE_DOMAIN = 'swaraya.ai';

// Portada generada: componente compartido con el blog.
export { BitCover };

const fecha = (d) => (d ? new Date(d).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }) : '');

const CSS = `
.is-top{display:flex;justify-content:space-between;align-items:flex-end;gap:32px}
.is-h2{font-size:44px;margin:22px 0 0}
.home-bits .is-all{display:inline-flex;gap:10px;align-items:center;font-family:var(--f-ui);font-size:15px;font-weight:600;color:var(--text);padding-bottom:4px;border-bottom:1px solid var(--text)}
.is-all span{transition:transform .2s}
.is-all:hover span{transform:translateX(4px)}
.is-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px}
.home-bits .is-card{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;color:var(--text)}
.is-cover{border-bottom:1px solid var(--line)}
.is-body{padding:22px 22px 24px;display:flex;flex-direction:column;gap:12px;flex:1}
.is-t{font-family:var(--f-ui);font-size:20px;font-weight:700;line-height:1.3;margin:0}
.is-min{margin-top:auto;font-family:var(--f-ui);font-size:13px;color:var(--text-3)}
.is-sk{min-height:330px}
@media (max-width:1000px){.is-grid{grid-template-columns:1fr}.is-top{flex-direction:column;align-items:flex-start}.is-h2{font-size:32px}}
`;

export default function Insights() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    let alive = true;
    getRecentPosts(3, SITE_DOMAIN).then((d) => alive && setPosts(d || [])).catch(() => alive && setPosts([]));
    return () => { alive = false; };
  }, []);

  return (
    <section data-theme="dia" data-screen-label="Insights" className="sx" data-testid="insights-section">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Folio n="10" total="11" label="Insights" className="sx-folio" />
      <div className="sx-in">
        <div className="is-top">
          <div>
            <Kicker>Insights</Kicker>
            <RevealTitle className="display is-h2" lines={['Perspectivas sobre inteligencia aplicada']} />
          </div>
          <a href="/blog" className="is-all" data-testid="insights-ver-todos">Ver todos los artículos <span aria-hidden="true">→</span></a>
        </div>

        {posts === null ? (
          <div className="is-grid">{[0, 1, 2].map((k) => <div key={k} className="is-card is-sk" />)}</div>
        ) : posts.length ? (
          <div className="is-grid">
            {posts.map((p) => (
              <a key={p.id || p.slug} href={`/blog/${p.slug}`} className="is-card" data-testid={`insight-${p.slug}`}>
                <div className="is-cover"><PostCover src={p.coverImage} seed={p.slug || p.title || ''} /></div>
                <div className="is-body">
                  <span className="mono-label" style={{ color: 'var(--text-3)' }}>{fecha(p.publishedAt)}</span>
                  <h3 className="is-t">{p.title}</h3>
                  <span className="is-min">{p.readingTime || '5'} min de lectura</span>
                </div>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
