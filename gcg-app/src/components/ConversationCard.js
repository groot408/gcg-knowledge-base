import React, { useState } from 'react';

const s = {
  card: (hover) => ({
    background: '#fff',
    border: `1px solid ${hover ? '#1a56db' : '#e5e7eb'}`,
    borderRadius: 12,
    padding: '20px 22px',
    marginBottom: 8,
    cursor: 'pointer',
    transition: 'border-color .15s, box-shadow .15s',
    boxShadow: hover ? '0 2px 16px rgba(26,86,219,.07)' : 'none',
  }),
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 4 },
  subject: { fontSize: 14, fontWeight: 600, color: '#111827', flex: 1, lineHeight: 1.4 },
  date: { fontSize: 11, color: '#9ca3af', whiteSpace: 'nowrap' },
  from: { fontSize: 12, color: '#6b7280', marginBottom: 8 },
  summary: { fontSize: 13, color: '#374151', lineHeight: 1.65, marginBottom: 10 },
  takeaway: {
    fontSize: 12, color: '#166534', background: '#f0fdf4',
    borderLeft: '2px solid #22c55e', padding: '8px 12px',
    borderRadius: '0 6px 6px 0', marginBottom: 10,
  },
  footer: { display: 'flex', gap: 5, flexWrap: 'wrap' },
  badgeCat: { padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#eff6ff', color: '#1e40af' },
  badgeType: { padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#fffbeb', color: '#92400e' },
  tag: { padding: '2px 7px', borderRadius: 12, fontSize: 11, background: '#f3f4f6', color: '#6b7280' },
};

export default function ConversationCard({ item, onClick }) {
  const [hover, setHover] = useState(false);
  const tags = (item.topics || '').split(',').filter(t => t.trim()).slice(0, 4);

  return (
    <div
      style={s.card(hover)}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      <div style={s.top}>
        <div style={s.subject}>{item.subject || '(no subject)'}</div>
        <div style={s.date}>{item.date}</div>
      </div>
      <div style={s.from}>{item.from}</div>
      {item.summary && <div style={s.summary}>{item.summary}</div>}
      {item.takeaway && <div style={s.takeaway}>{item.takeaway}</div>}
      <div style={s.footer}>
        {item.category && <span style={s.badgeCat}>{item.category}</span>}
        {item.type && <span style={s.badgeType}>{item.type}</span>}
        {tags.map(t => <span key={t} style={s.tag}>#{t.trim()}</span>)}
      </div>
    </div>
  );
}
