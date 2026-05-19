// VisitBlock.jsx — Mode 1 "Plan a Visit" closer with address, service time, motto

function VisitBlock() {
  return (
    <section style={{
      background: '#0d0d0d',
      color: '#ffffff',
      position: 'relative',
      overflow: 'hidden',
      padding: 'clamp(80px, 10vw, 140px) var(--page-x)',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#b5a97a' }}></div>
      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 6, background: '#4D3033' }}></div>
      <img src="../../assets/logo/mark-light.png" alt=""
           style={{ position: 'absolute', left: '-12%', top: '-20%', height: '140%', opacity: 0.08, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
        <div className="v-eyebrow v-eyebrow--khaki" style={{ marginBottom: 28 }}>PLAN A VISIT</div>
        <div style={{ width: 200, height: 1, background: '#333', marginBottom: 40 }}></div>

        <h2 className="v-display v-h2" style={{ fontSize: 'clamp(48px, 7vw, 96px)' }}>
          COME IN.<br/>
          <span style={{ color: '#b5a97a' }}>THERE&rsquo;S ROOM</span> HERE.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 48, marginTop: 56, maxWidth: 1100 }}>
          <div>
            <div className="v-eyebrow v-eyebrow--khaki" style={{ marginBottom: 8 }}>SERVICE TIME</div>
            <div style={{ fontFamily: 'Archivo, sans-serif', fontWeight: 900, fontSize: 32, color: '#ffffff', textTransform: 'uppercase' }}>SUNDAYS AT 10A</div>
          </div>
          <div>
            <div className="v-eyebrow v-eyebrow--khaki" style={{ marginBottom: 8 }}>ADDRESS</div>
            <div style={{ fontFamily: 'PT Serif, serif', fontSize: 18, color: '#ffffff', lineHeight: 1.5 }}>
              11500 W 84th Ave<br/>Arvada, CO 80005
            </div>
          </div>
          <div>
            <div className="v-eyebrow v-eyebrow--khaki" style={{ marginBottom: 8 }}>WHAT TO EXPECT</div>
            <div style={{ fontFamily: 'PT Serif, serif', fontStyle: 'italic', fontSize: 17, color: '#b5a97a', lineHeight: 1.5 }}>
              60 minutes. Real preaching. Real worship. Coffee in the back. We&rsquo;ll save you a seat.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 14, marginTop: 56, flexWrap: 'wrap' }}>
          <a href="#" className="v-btn v-btn--white-on-dark">LET US KNOW YOU&rsquo;RE COMING</a>
          <a href="#" className="v-btn v-btn--ghost-dark">GET DIRECTIONS</a>
        </div>
      </div>
    </section>
  );
}

window.VisitBlock = VisitBlock;
