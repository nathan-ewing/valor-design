// FourPillars.jsx — Mode 2 surface, numbered list in fixed brand order

function FourPillars() {
  const pillars = [
    { num: '01', name: 'UNAPOLOGETIC PREACHING', verse: '2 Timothy 4:2', desc: 'Proclaiming the authority of God\u2019s Word without apology.' },
    { num: '02', name: 'UNASHAMED WORSHIP', verse: 'John 4:24', desc: 'Lifting high the name of Jesus through worship in spirit and truth.' },
    { num: '03', name: 'UNAFRAID WITNESS', verse: 'Ephesians 6:19\u201320', desc: 'Sharing the good news of Jesus in truth and love.' },
    { num: '04', name: 'UNCEASING PRAYER', verse: 'Ephesians 6:18', desc: 'Believing firmly in the power of prayer in every season.' },
  ];
  return (
    <section className="v-section v-section--warm">
      <div className="v-section__inner">
        <div className="v-eyebrow" style={{ marginBottom: 18 }}>FOUNDATIONS</div>
        <h2 className="v-display v-h2" style={{ color: '#1a1a1a' }}>FOUR PILLARS.</h2>
        <p className="v-framing v-framing--dark" style={{ maxWidth: 760, marginTop: 16 }}>
          What we are. What we are not. Always in this order.
        </p>
        <div className="v-double-rule" style={{ marginTop: 40, marginBottom: 40 }}></div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, marginTop: 24 }}>
          {pillars.map(p => (
            <div key={p.num} style={{ paddingTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <span className="v-num-badge">{p.num}</span>
                <span className="v-eyebrow">{p.verse}</span>
              </div>
              <div className="v-display v-h3" style={{ color: '#1a1a1a', lineHeight: 1.05 }}>{p.name}</div>
              <p className="v-body" style={{ marginTop: 14, fontSize: 16 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.FourPillars = FourPillars;
