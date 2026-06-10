import React, { useMemo } from 'react';
import ConversationCard from './ConversationCard';

const s = {
  page: { maxWidth: 900, margin: '0 auto', padding: '32px 20px 60px' },
  pageTitle: { fontSize: 22, fontWeight: 700, color: '#111827', letterSpacing: '-0.5px', marginBottom: 4 },
  pageSub: { fontSize: 14, color: '#6b7280', marginBottom: 28 },
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 32 },
  statCard: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '16px 18px' },
  statLabel: { fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.6px', color: '#9ca3af', marginBottom: 6 },
  statNum: { fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.5px' },
  statSub: { fontSize: 12, color: '#6b7280', marginTop: 3 },
  sectionHead: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { fontSize: 14, fontWeight: 600, color: '#111827' },
  topicsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 32 },
  topicChip: (hover) => ({
    background: '#fff', border: `1px solid ${hover ? '#1a56db' : '#e5e7eb'}`,
    borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'border-color .15s',
  }),
  topicName: { fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 3 },
  topicCount: { fontSize: 11, color: '#9ca3af' },
  topicBarWrap: { height: 3, background: '#e5e7eb', borderRadius: 2, marginTop: 8, overflow: 'hidden' },
  topicBarFill: (pct) => ({ height: '100%', borderRadius: 2, background: '#1a56db', width: `${pct}%` }),
  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8, marginBottom: 32 },
  catRow: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 },
  catName: { fontSize: 13, fontWeight: 500, color: '#111827', flex: 1 },
  catCount: { fontSize: 12, color: '#6b7280' },
  catBarWrap: { flex: 2, height: 4, background: '#f3f4f6', borderRadius: 2, overflow: 'hidden' },
  catBarFill: (pct) => ({ height: '100%', borderRadius: 2, background: '#1a56db', width: `${pct}%` }),
  resultsLabel: { fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.6px', color: '#9ca3af', marginBottom: 14 },
};

function TopicChip({ topic, count, maxCount }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div style={s.topicChip(hover)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={s.topicName}>#{topic}</div>
      <div style={s.topicCount}>{count} conversation{count !== 1 ? 's' : ''}</div>
      <div style={s.topicBarWrap}><div style={s.topicBarFill(Math.round((count / maxCount) * 100))} /></div>
    </div>
  );
}

export default function AnalyticsPage({ allData, loading, onSelect }) {
  const stats = useMemo(() => {
    if (!allData.length) return null;

    const catCounts = {};
    const topicCounts = {};
    const typeCounts = {};

    allData.forEach(item => {
      if (item.category) catCounts[item.category] = (catCounts[item.category] || 0) + 1;
      if (item.type) typeCounts[item.type] = (typeCounts[item.type] || 0) + 1;
      (item.topics || '').split(',').forEach(t => {
        const tag = t.trim();
        if (tag) topicCounts[tag] = (topicCounts[tag] || 0) + 1;
      });
    });

    const topCategories = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
    const topTopics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).slice(0, 9);
    const topType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0];

    return { catCounts, topicCounts, typeCounts, topCategories, topTopics, topType };
  }, [allData]);

  const recent = allData.slice(0, 5);
  const maxTopicCount = stats ? Math.max(...stats.topTopics.map(t => t[1])) : 1;
  const maxCatCount = stats ? Math.max(...stats.topCategories.map(c => c[1])) : 1;

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: '#9ca3af' }}>Loading analytics…</div>;

  return (
    <div style={s.page}>
      <div style={s.pageTitle}>Analytics</div>
      <div style={s.pageSub}>Insights from your e-list conversations</div>

      <div style={s.grid4}>
        <div style={s.statCard}>
          <div style={s.statLabel}>Total conversations</div>
          <div style={s.statNum}>{allData.length}</div>
          <div style={s.statSub}>across all e-lists</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statLabel}>Top category</div>
          <div style={{ ...s.statNum, fontSize: 17, paddingTop: 4 }}>
            {stats?.topCategories[0]?.[0] || '—'}
          </div>
          <div style={s.statSub}>{stats?.topCategories[0]?.[1] || 0} conversations</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statLabel}>Most common type</div>
          <div style={{ ...s.statNum, fontSize: 17, paddingTop: 4 }}>
            {stats?.topType?.[0] || '—'}
          </div>
          <div style={s.statSub}>{stats?.topType?.[1] || 0} conversations</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statLabel}>Unique topics</div>
          <div style={s.statNum}>{stats ? Object.keys(stats.topicCounts).length : 0}</div>
          <div style={s.statSub}>tags identified by AI</div>
        </div>
      </div>

      <div style={s.sectionHead}>
        <div style={s.sectionTitle}>Trending topics</div>
      </div>
      <div style={s.topicsGrid}>
        {stats?.topTopics.map(([topic, count]) => (
          <TopicChip key={topic} topic={topic} count={count} maxCount={maxTopicCount} />
        ))}
      </div>

      <div style={s.sectionHead}>
        <div style={s.sectionTitle}>Conversations by category</div>
      </div>
      <div style={s.catGrid}>
        {stats?.topCategories.map(([cat, count]) => (
          <div key={cat} style={s.catRow}>
            <div style={s.catName}>{cat}</div>
            <div style={s.catBarWrap}><div style={s.catBarFill(Math.round((count / maxCatCount) * 100))} /></div>
            <div style={s.catCount}>{count}</div>
          </div>
        ))}
      </div>

      <div style={s.sectionHead}>
        <div style={s.sectionTitle}>Most recent conversations</div>
      </div>
      <div style={s.resultsLabel}>{recent.length} shown</div>
      {recent.map((item, i) => (
        <ConversationCard key={item.id || i} item={item} onClick={() => onSelect(item)} />
      ))}
    </div>
  );
}
