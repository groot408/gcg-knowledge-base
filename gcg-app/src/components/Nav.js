import React from 'react';

const styles = {
  nav: {
    background: '#fff',
    borderBottom: '1px solid #e5e7eb',
    padding: '0 32px',
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontWeight: 700,
    fontSize: 15,
    color: '#111827',
  },
  links: { display: 'flex', gap: 4 },
  link: (active) => ({
    padding: '6px 14px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    color: active ? '#1a56db' : '#6b7280',
    background: active ? '#eff6ff' : 'none',
    border: 'none',
    cursor: 'pointer',
  }),
};

export default function Nav({ page, setPage, total }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="14" fill="#eff6ff" />
          <ellipse cx="14" cy="8" rx="4" ry="4.5" fill="#1a56db" />
          <ellipse cx="14" cy="20" rx="4" ry="4.5" fill="#16a34a" />
          <ellipse cx="8" cy="14" rx="4.5" ry="4" fill="#16a34a" />
          <ellipse cx="20" cy="14" rx="4.5" ry="4" fill="#1a56db" />
          <circle cx="14" cy="14" r="3.5" fill="#fff" />
        </svg>
        GCG Knowledge Base
      </div>
      <div style={styles.links}>
        <button style={styles.link(page === 'search')} onClick={() => setPage('search')}>
          <i className="ti ti-search" style={{ marginRight: 5 }} />
          Search
        </button>
        <button style={styles.link(page === 'analytics')} onClick={() => setPage('analytics')}>
          <i className="ti ti-chart-bar" style={{ marginRight: 5 }} />
          Analytics
        </button>
      </div>
    </nav>
  );
}
