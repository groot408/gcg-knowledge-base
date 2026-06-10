import React, { useEffect } from 'react';

const s = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)',
    zIndex: 100, display: 'flex', alignItems: 'center',
    justifyContent: 'center', padding: 20,
  },
  modal: {
    background: '#fff', borderRadius: 16, maxWidth: 660,
    width: '100%', maxHeight: '88vh', overflowY: 'auto',
    boxShadow: '0 24px 80px rgba(0,0,0,.18)',
  },
  head: {
    padding: '20px 24px 16px', borderBottom: '1px solid #f3f4f6',
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', gap: 12, position: 'sticky',
    top: 0, background: '#fff', borderRadius: '16px 16px 0 0',
  },
  title: { fontSize: 15, fontWeight: 600, flex: 1, lineHeight: 1.4, color: '#111827' },
  closeBtn: {
    background: 'none', border: 'none', fontSize: 20,
    color: '#9ca3af', cursor: 'pointer', padding: 2, lineHeight: 1,
  },
  body: { padding: '20px 24px' },
  meta: { fontSize: 13, color: '#6b7280', marginBottom: 14, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  summary: { background: '#f9fafb', borderRadius: 10, padding: '13px 16px', fontSize: 14, lineHeight: 1.65, marginBottom: 12, color: '#374151' },
  takeaway: { background: '#f0fdf4', borderLeft: '2px solid #22c55e', padding: '9px 13px', borderRadius: '0 8px 8px 0', fontSize: 13, color: '#166534', marginBottom: 12, lineHeight: 1.5 },
  tags: { display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 14 },
  tag: { padding: '2px 8px', borderRadius: 12, fontSize: 11, background: '#f3f4f6', color: '#6b7280' },
  bodyText: { fontSize: 13, color: '#374151', lineHeight: 1.75, whiteSpace: 'pre-wrap', background: '#fafafa', borderRadius: 10, padding: 14, maxHeight: 280, overflowY: 'auto', border: '1px solid #f0f0f0' },
  badgeCat: { padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#eff6ff', color: '#1e40af' },
  badgeType: { padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#fffbeb', color: '#92400e' },
};

export default function Modal({ item, onClose }) {
  useEffect(() => {
    const handler = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const tags = (item.topics || '').split(',').filter(t => t.trim());

  return (
    <div style={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={s.head}>
          <div style={s.title}>{item.subject || '(no subject)'}</div>
          <button style={s.closeBtn} onClick={onClose} aria-label="Close">
            <i className="ti ti-x" />
          </button>
        </div>
        <div style={s.body}>
          <div style={s.meta}>
            <span>{item.from}</span>
            <span>·</span>
            <span>{item.date}</span>
            {item.category && <span style={s.badgeCat}>{item.category}</span>}
            {item.type && <span style={s.badgeType}>{item.type}</span>}
          </div>
          {item.summary && <div style={s.summary}><strong>Summary:</strong><br />{item.summary}</div>}
          {item.takeaway && <div style={s.takeaway}>{item.takeaway}</div>}
          {tags.length > 0 && (
            <div style={s.tags}>{tags.map(t => <span key={t} style={s.tag}>#{t.trim()}</span>)}</div>
          )}
          <div style={s.bodyText}>{item.body || 'No content available.'}</div>
        </div>
      </div>
    </div>
  );
}
