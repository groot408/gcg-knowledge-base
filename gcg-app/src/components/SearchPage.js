import React, { useState, useEffect, useCallback } from 'react';
import ConversationCard from './ConversationCard';

const CATEGORIES = [
  { label: 'All', val: '' },
  { label: 'Hiring & HR', val: 'Hiring & HR' },
  { label: 'Merchandising', val: 'Merchandising' },
  { label: 'Financial', val: 'Financial & Benchmarking' },
  { label: 'Marketing', val: 'Marketing' },
  { label: 'Operations', val: 'Operations' },
  { label: 'Plants & Products', val: 'Plants & Products' },
  { label: 'General', val: 'General Discussion' },
];

const s = {
  hero: {
    background: '#fff',
    borderBottom: '1px solid #e5e7eb',
    padding: '52px 32px 40px',
    textAlign: 'center',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: '#1a56db',
    marginBottom: 10,
  },
  h1: {
    fontSize: 38,
    fontWeight: 700,
    letterSpacing: '-1.5px',
    color: '#111827',
    marginBottom: 8,
    lineHeight: 1.1,
  },
  sub: { fontSize: 16, color: '#6b7280', marginBottom: 28 },
  searchBar: {
    maxWidth: 580,
    margin: '0 auto',
    display: 'flex',
    gap: 8,
  },
  input: {
    flex: 1,
    padding: '14px 18px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 12,
    fontSize: 16,
    outline: 'none',
    color: '#111827',
    background: '#fff',
    transition: 'border-color .2s',
  },
  btn: {
    padding: '14px 24px',
    background: '#1a56db',
    color: '#fff',
    border: 'none',
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 600,
  },
  pills: {
    display: 'flex',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
    flexWrap: 'wrap',
  },
  pill: (active) => ({
    padding: '6px 14px',
    border: `1px solid ${active ? '#1a56db' : '#e5e7eb'}`,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 500,
    color: active ? '#fff' : '#6b7280',
    background: active ? '#1a56db' : '#fff',
    cursor: 'pointer',
    transition: 'all .15s',
  }),
  page: { maxWidth: 860, margin: '0 auto', padding: '28px 20px 60px' },
  resultsLabel: {
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '.6px',
    color: '#9ca3af',
    marginBottom: 14,
  },
  empty: { textAlign: 'center', padding: '60px 24px', color: '#6b7280' },
  emptyH: { fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 8 },
  loading: { textAlign: 'center', padding: '60px', color: '#9ca3af', fontSize: 15 },
};

export default function SearchPage({ allData, loading, scriptUrl, onSelect }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    setResults(allData);
  }, [allData]);

  const doSearch = useCallback(async (q, cat) => {
    if (!q && !cat) { setResults(allData); return; }
    setSearching(true);
    try {
      const params = new URLSearchParams({ action: 'search' });
      if (q) params.set('q', q);
      if (cat) params.set('category', cat);
      const r = await fetch(`${scriptUrl}?${params}`);
      const d = await r.json();
      setResults(d.results || []);
    } catch (e) {}
    setSearching(false);
  }, [allData, scriptUrl]);

  useEffect(() => {
    const t = setTimeout(() => doSearch(query, category), 350);
    return () => clearTimeout(t);
  }, [query, category, doSearch]);

  const label = query
    ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
    : category
    ? `${results.length} conversations in ${category}`
    : 'Recent conversations';

  return (
    <div>
      <div style={s.hero}>
        <div style={s.eyebrow}>The Garden Center Group</div>
        <h1 style={s.h1}>Find any conversation,<br />instantly</h1>
        <p style={s.sub}>
          {loading ? 'Loading archive…' : `${allData.length} e-list discussions — AI-summarized and searchable`}
        </p>
        <div style={s.searchBar}>
          <input
            style={s.input}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Try: hiring seasonal staff, end-cap displays, credit card fees…"
          />
          <button style={s.btn} onClick={() => doSearch(query, category)}>
            Search
          </button>
        </div>
        <div style={s.pills}>
          {CATEGORIES.map(c => (
            <button
              key={c.val}
              style={s.pill(category === c.val)}
              onClick={() => setCategory(c.val)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div style={s.page}>
        {loading ? (
          <div style={s.loading}>Loading conversations…</div>
        ) : (
          <>
            <div style={s.resultsLabel}>{label}</div>
            {results.length === 0 ? (
              <div style={s.empty}>
                <div style={s.emptyH}>No conversations found</div>
                <p>Try a different keyword or clear the category filter.</p>
              </div>
            ) : (
              results.map((item, i) => (
                <ConversationCard key={item.id || i} item={item} onClick={() => onSelect(item)} />
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}
