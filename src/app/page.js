import HomeBits from '@/components/bits/HomeBits';

/**
 * Home · réplica exacta de «Swaraya Home Bits v3.dc.html» (handoff v3.1).
 * Los componentes anteriores (Navbar, Hero, Footer…) siguen en
 * /src/components y los usan el blog y las páginas legales.
 */
export default function Home() {
  return (
    <div className="App" data-testid="swaraya-app">
      <HomeBits />
    </div>
  );
}
