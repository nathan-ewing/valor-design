// SermonSeriesCard.jsx — current series block, Mode 1 right card, Mode 2 left framing

function SermonSeriesCard() {
  return (
    <section className="v-section v-section--white">
      <div className="v-section__inner" style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 1fr',
        gap: 64,
        alignItems: 'stretch',
      }}>
        {/* Left — framing */}
        <div>
          <div className="v-eyebrow" style={{ marginBottom: 18 }}>CURRENT SERIES &nbsp; · &nbsp; WEEK 03 of 08</div>
          <h2 className="v-display v-h2" style={{ color: '#1a1a1a', marginBottom: 24 }}>RESILIENT<br/>FAITH.</h2>
          <p className="v-body" style={{ maxWidth: 540, fontSize: 17 }}>
            An eight-week study in Paul&rsquo;s letter to the Ephesians, gathered around what Christ has already done. Resilient faith is built, not absorbed.
          </p>
          <div className="v-callout" style={{ marginTop: 32, maxWidth: 560 }}>
            <div className="v-eyebrow" style={{ marginBottom: 10 }}>ANCHOR VERSE</div>
            <div style={{ fontFamily: 'PT Serif, serif', fontStyle: 'italic', fontSize: 18, lineHeight: 1.5, color: '#1a1a1a' }}>
              &ldquo;Finally, be strong in the Lord and in the strength of his might.&rdquo;<br/>
              <span style={{ fontStyle: 'normal', fontFamily: 'Archivo, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.18em', color: '#4D3033', textTransform: 'uppercase' }}>EPHESIANS 6:10 &nbsp; · &nbsp; ESV</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 36, flexWrap: 'wrap' }}>
            <a href="#" className="v-btn v-btn--primary">LISTEN TO SERIES</a>
            <a href="#" className="v-btn v-btn--ghost-light">SMALL GROUP GUIDE</a>
          </div>
        </div>

        {/* Right — Mode 1 series card */}
        <div style={{
          background: '#0d0d0d',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          minHeight: 540,
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#b5a97a' }}></div>
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 6, background: '#4D3033' }}></div>
          <img src="../../assets/logo/mark-light.png" alt=""
               style={{ position: 'absolute', right: '-15%', top: '-10%', height: '125%', opacity: 0.12, pointerEvents: 'none' }} />
          <div style={{ position: 'relative', padding: '56px 48px' }}>
            <div className="v-eyebrow v-eyebrow--khaki">SERIES &nbsp; · &nbsp; EPHESIANS</div>
            <div style={{ width: 120, height: 1, background: '#333', marginTop: 12, marginBottom: 40 }}></div>
            <div className="v-display" style={{ fontSize: 84, lineHeight: 0.95 }}>
              RESILIENT<br/>FAITH
            </div>
            <p className="v-framing" style={{ marginTop: 36, maxWidth: 420 }}>
              Built, not absorbed. Eight weeks in Ephesians.
            </p>
            <div style={{ position: 'absolute', left: 48, bottom: 36, right: 48, display: 'flex', alignItems: 'center', gap: 16 }}>
              <img src="../../assets/logo/horizontal-light.png" alt="Valor" style={{ height: 24 }} />
              <span style={{ marginLeft: 'auto', fontFamily: 'PT Serif, serif', fontSize: 13, color: '#aaaaaa' }}>Week 03 &middot; Sun May 10</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.SermonSeriesCard = SermonSeriesCard;
