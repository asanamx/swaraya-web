import { Logo, Bit, Kicker, Folio, Cota, Nota, Sello, PenMark, Underline } from '@/components/brand';

// Página oculta de revisión: sin enlaces desde el sitio y fuera de buscadores.
export const metadata = {
  title: 'Primitivos de marca · revisión',
  robots: { index: false, follow: false },
};

const Fila = ({ titulo, children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 24, alignItems: 'center', padding: '22px 0', borderTop: '1px solid var(--line)' }}>
    <span className="mono-label" style={{ color: 'var(--text-3)' }}>{titulo}</span>
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 28 }}>{children}</div>
  </div>
);

const Lamina = ({ theme }) => (
  <section data-theme={theme} className="grain" style={{ position: 'relative', padding: '96px 80px 80px' }}>
    <Folio n={theme === 'noche' ? '01' : '02'} total="02" label={`Tema ${theme}`} />
    <Kicker>Primitivos de marca · {theme}</Kicker>
    <h2 className="display" style={{ fontSize: 56, margin: '20px 0 40px' }}>Tema {theme}</h2>

    <Fila titulo="Logo">
      <Logo height={40} />
      <Logo height={24} />
      <Logo height={56} variant="monograma" />
    </Fila>
    <Fila titulo="Bit">
      {['on', 'ink', 'off', 'err'].map((s) => (
        <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <Bit state={s} size={12} />
          <span className="nota">{s} · 12</span>
        </span>
      ))}
      <span style={{ display: 'inline-flex', gap: 4 }}>
        <Bit state="on" size={24} /><Bit state="ink" size={24} /><Bit state="off" size={24} /><Bit state="err" size={24} />
      </span>
    </Fila>
    <Fila titulo="Kicker">
      <Kicker>Agencia de inteligencia aplicada</Kicker>
      <Kicker>México · LatAm</Kicker>
    </Fila>
    <Fila titulo="Folio">
      <span className="nota">arriba a la derecha de esta lámina →</span>
    </Fila>
    <Fila titulo="Cota">
      <div style={{ display: 'flex', gap: 16, width: '100%', maxWidth: 720 }}>
        <Cota label="2 semanas" width={200} />
        <Cota label="3 semanas" width={300} />
        <Cota label="permanente" width={220} openRight />
      </div>
    </Fila>
    <Fila titulo="Nota">
      <Nota title="bit de criterio">cada cuadro es una decisión que tu gente ya sabe tomar.</Nota>
      <Nota>el criterio de la derecha casi nunca está escrito.</Nota>
    </Fila>
    <Fila titulo="Sello">
      <Sello iniciales="VB" texto="firmado" />
    </Fila>
    <Fila titulo="PenMark">
      <div style={{ position: 'relative', padding: '10px 18px' }}>
        <span className="display" style={{ fontSize: 28 }}>criterio</span>
        <PenMark width={190} height={58} seed={7} style={{ position: 'absolute', left: -6, top: -4 }} />
      </div>
      <PenMark width={120} height={44} seed={3} />
    </Fila>
    <Fila titulo="Underline">
      <div>
        <span className="display" style={{ fontSize: 28 }}>tu mejor criterio</span>
        <Underline width={300} seed={11} style={{ marginTop: 4 }} />
      </div>
      <Underline width={140} seed={5} />
    </Fila>
  </section>
);

export default function BrandPage() {
  return (
    <main>
      <Lamina theme="noche" />
      <Lamina theme="dia" />
    </main>
  );
}
