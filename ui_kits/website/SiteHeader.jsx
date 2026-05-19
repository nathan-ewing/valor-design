// SiteHeader.jsx — top nav for valor.church
// Top utility strip in khaki, then a black bar with horizontal-light wordmark + nav.

function SiteHeader({ active = 'home' }) {
  const nav = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'sermons', label: 'SERMONS' },
    { id: 'groups', label: 'GROUPS' },
    { id: 'events', label: 'EVENTS' },
    { id: 'give', label: 'GIVE' },
  ];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      {/* Khaki top strip */}
      <div className="v-strip"></div>

      {/* Utility row */}
      <div style={{
        background: '#0d0d0d',
        color: '#b5a97a',
        fontFamily: 'PT Serif, serif',
        fontStyle: 'italic',
        fontSize: 13,
        padding: '8px var(--page-x)',
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        borderBottom: '1px solid #232323',
      }}>
        <span>Sundays at 10a</span>
        <span style={{ color: '#444' }}>·</span>
        <span>11500 W 84th Ave, Arvada, CO 80005</span>
        <span style={{ marginLeft: 'auto', color: '#aaaaaa', fontStyle: 'normal', fontFamily: 'Archivo, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase' }}>@MYVALORCHURCHCO</span>
      </div>

      {/* Main bar */}
      <div style={{
        background: '#1a1a1a',
        padding: '18px var(--page-x)',
        display: 'flex',
        alignItems: 'center',
        gap: 40,
      }}>
        <a href="#" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src="../../assets/logo/horizontal-light.png" alt="Valor Church" style={{ height: 32 }} />
        </a>
        <nav style={{ display: 'flex', gap: 32, marginLeft: 24 }}>
          {nav.map(item => (
            <a key={item.id} href="#"
               className={active === item.id ? 'nav-active' : ''}
               style={{
                 fontFamily: 'Archivo, sans-serif',
                 fontWeight: 700,
                 fontSize: 12,
                 letterSpacing: '0.18em',
                 textTransform: 'uppercase',
                 color: active === item.id ? '#b5a97a' : '#ffffff',
                 textDecoration: 'none',
                 paddingBottom: 4,
                 borderBottom: active === item.id ? '1.5px solid #b5a97a' : '1.5px solid transparent',
               }}>
              {item.label}
            </a>
          ))}
        </nav>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
          <a href="#" className="v-link v-link--on-dark">Listen</a>
          <a href="#" className="v-btn v-btn--white-on-dark">PLAN A VISIT</a>
        </div>
      </div>
    </header>
  );
}

window.SiteHeader = SiteHeader;
