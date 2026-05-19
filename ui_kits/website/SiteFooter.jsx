// SiteFooter.jsx — dark footer with lockup, link columns, social, motto stamp

function SiteFooter() {
  const colA = ['About', 'What We Believe', 'Leadership', 'Statement of Faith'];
  const colB = ['Sermons', 'Small Groups', 'Events', 'Membership'];
  const colC = ['Give', 'Volunteer', 'Prayer Request', 'Contact'];
  return (
    <footer style={{ background: '#000000', color: '#ffffff' }}>
      {/* Top double rule */}
      <div style={{ height: 4, background: '#b5a97a' }}></div>

      <div style={{ padding: 'clamp(56px, 7vw, 96px) var(--page-x) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 48, alignItems: 'flex-start' }}>
            <div>
              <img src="../../assets/logo/vertical-light.png" alt="Valor Church" style={{ width: 140 }} />
              <p style={{ fontFamily: 'PT Serif, serif', fontStyle: 'italic', fontSize: 16, color: '#b5a97a', marginTop: 24, maxWidth: 320, lineHeight: 1.5 }}>
                Stop Drifting. Build Resilient Faith.
              </p>
              <div style={{ fontFamily: 'PT Serif, serif', fontSize: 15, color: '#ffffff', marginTop: 24, lineHeight: 1.6 }}>
                11500 W 84th Ave<br/>Arvada, CO 80005<br/>
                <span style={{ color: '#aaaaaa' }}>Sundays at 10a</span>
              </div>
            </div>
            {[
              { title: 'CHURCH', links: colA },
              { title: 'CONNECT', links: colB },
              { title: 'NEXT STEPS', links: colC },
            ].map(col => (
              <div key={col.title}>
                <div className="v-eyebrow v-eyebrow--khaki" style={{ marginBottom: 18 }}>{col.title}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {col.links.map(l => (
                    <li key={l}>
                      <a href="#" style={{ fontFamily: 'PT Serif, serif', fontSize: 15, color: '#ffffff', textDecoration: 'none' }}
                         onMouseOver={(e) => { e.currentTarget.style.color = '#b5a97a'; }}
                         onMouseOut={(e) => { e.currentTarget.style.color = '#ffffff'; }}>
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: '#222', margin: '64px 0 32px' }}></div>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 24, paddingBottom: 40 }}>
            <div style={{ fontFamily: 'Archivo, sans-serif', fontWeight: 900, fontSize: 18, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              ALL FOR HIM. ALL EXCELLENT. ALL IN.
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 24 }}>
              <span style={{ fontFamily: 'Archivo, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', color: '#b5a97a', textTransform: 'uppercase' }}>@MYVALORCHURCHCO</span>
              <span style={{ color: '#444' }}>·</span>
              <span style={{ fontFamily: 'PT Serif, serif', fontSize: 13, color: '#aaaaaa' }}>valor.church</span>
              <span style={{ color: '#444' }}>·</span>
              <span style={{ fontFamily: 'PT Serif, serif', fontSize: 13, color: '#aaaaaa' }}>&copy; 2025 Valor Church</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

window.SiteFooter = SiteFooter;
