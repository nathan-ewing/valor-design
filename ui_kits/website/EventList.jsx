// EventList.jsx — upcoming events list, Mode 2 surface

function EventList() {
  const events = [
    { num: '01', day: 'THU', date: 'MAY 15', time: '7:00P', name: 'Resilient Faith — Small Group', where: 'Various homes &middot; Arvada', cta: 'JOIN A GROUP' },
    { num: '02', day: 'SAT', date: 'MAY 31', time: '9:00A', name: 'Men\u2019s Breakfast &amp; Prayer', where: 'Valor Church &middot; 11500 W 84th Ave', cta: 'RSVP' },
    { num: '03', day: 'SAT', date: 'JUN 07', time: '9:00A', name: 'Membership Class', where: 'Valor Church', cta: 'SAVE A SEAT' },
    { num: '04', day: 'SUN', date: 'JUN 22', time: '10:00A', name: 'Baptism Sunday', where: 'Valor Church', cta: 'STEP FORWARD' },
  ];
  return (
    <section className="v-section v-section--warm">
      <div className="v-section__inner">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="v-eyebrow" style={{ marginBottom: 18 }}>WHAT&rsquo;S NEXT</div>
            <h2 className="v-display v-h2" style={{ color: '#1a1a1a' }}>UPCOMING.</h2>
          </div>
          <a href="#" className="v-link">SEE THE CALENDAR &rarr;</a>
        </div>
        <div className="v-double-rule"></div>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {events.map((e, i) => (
            <li key={e.num} style={{
              display: 'grid',
              gridTemplateColumns: 'auto auto 1fr auto',
              gap: 36,
              alignItems: 'center',
              padding: '24px 0',
              borderBottom: i === events.length - 1 ? 'none' : '0.6px solid #cdc5bb',
            }}>
              <span className="v-num-badge">{e.num}</span>
              <div style={{ minWidth: 100 }}>
                <div style={{ fontFamily: 'Archivo, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', color: '#4D3033', textTransform: 'uppercase' }}>{e.day} &middot; {e.date}</div>
                <div style={{ fontFamily: 'PT Serif, serif', fontStyle: 'italic', fontSize: 14, color: '#2e2e2e', marginTop: 4 }}>{e.time}</div>
              </div>
              <div>
                <div style={{ fontFamily: 'Archivo, sans-serif', fontWeight: 900, fontSize: 22, textTransform: 'uppercase', color: '#1a1a1a' }} dangerouslySetInnerHTML={{ __html: e.name }} />
                <div className="v-body" style={{ fontSize: 15, marginTop: 4 }} dangerouslySetInnerHTML={{ __html: e.where }} />
              </div>
              <a href="#" className="v-link">{e.cta} &rarr;</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

window.EventList = EventList;
