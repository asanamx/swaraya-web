/**
 * SiteShell · carcasa v10 para páginas internas (blog, artículo, legales):
 * SiteNav + contenido + SiteFooter, con la base tipográfica del sistema.
 */
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';

const CSS = `
.v10{min-height:100vh;background:var(--bg);color:var(--text);font-family:var(--f-ui);line-height:normal;font-size:16px}
.v10 a{color:inherit;text-decoration:none}
.v10 :focus{outline:none}
.v10 :focus-visible{outline:2px solid currentColor;outline-offset:2px}
.v10 button,.v10 input,.v10 textarea{font-family:inherit}
.v10 .sx-hd{padding:96px 0 88px}
.v10 .v-back{display:inline-flex;align-items:center;gap:10px;color:var(--text-3);transition:color .15s,gap .2s}
.v10 .v-back:hover{color:var(--text);gap:14px}
@media (max-width:900px){.v10 .sx-hd{padding:56px 0 56px}}
`;

export default function SiteShell({ children, testId }) {
  return (
    <div className="v10 home-bits" data-theme="dia" data-testid={testId}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
