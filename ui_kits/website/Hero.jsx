// Hero.jsx — Mode 1 hero with ghost V-mark and Archivo Black display

function Hero() {
  return (
    <section style={{
      background: '#0d0d0d',
      color: '#ffffff',
      position: 'relative',
      overflow: 'hidden',
      padding: 'clamp(80px, 12vw, 180px) var(--page-x)',
      minHeight: 620,
    }}>
      {/* Left burgundy rail */}
      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 6, background: '#4D3033' }}></div>

      {/* Ghost V-mark */}
      <img
        src="../../assets/logo/mark-light.png"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-8%',
          top: '-10%',
          height: '125%',
          opacity: 0.10,
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
        <div className="v-eyebrow v-eyebrow--khaki" style={{ marginBottom: 28 }}>A FAITH FAMILY IN NW ARVADA</div>
        <div style={{ width: 200, height: 1, background: '#333', marginBottom: 40 }}></div>

        <h1 className="v-display v-h1" style={{ maxWidth: 1100 }}>
          STOP DRIFTING.<br/>
          <span style={{ color: '#b5a97a' }}>BUILD</span> RESILIENT FAITH.
        </h1>

        <p className="v-framing" style={{ maxWidth: 720, marginTop: 36 }}>
          We exalt God by boldly making disciples of valor, uniting as a faith family, and serving our city. Sundays at 10a.
        </p>

        <div style={{ display: 'flex', gap: 14, marginTop: 48, flexWrap: 'wrap' }}>
          <a href="#" className="v-btn v-btn--white-on-dark">PLAN A VISIT</a>
          <a href="#" className="v-btn v-btn--ghost-dark">LISTEN TO SERMONS</a>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
