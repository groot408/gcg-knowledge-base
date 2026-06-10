import React, { useState, useEffect } from 'react';
import Nav from './components/Nav';
import SearchPage from './components/SearchPage';
import AnalyticsPage from './components/AnalyticsPage';
import Modal from './components/Modal';

const SCRIPT_URL = process.env.REACT_APP_SCRIPT_URL;

export default function App() {
  const [page, setPage] = useState('search');
  const [allData, setAllData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    fetch(`${SCRIPT_URL}?action=search`)
      .then(r => r.json())
      .then(d => {
        setAllData(d.results || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <Nav page={page} setPage={setPage} total={allData.length} />
      {page === 'search' && (
        <SearchPage
          allData={allData}
          loading={loading}
          scriptUrl={SCRIPT_URL}
          onSelect={setSelectedCard}
        />
      )}
      {page === 'analytics' && (
        <AnalyticsPage allData={allData} loading={loading} onSelect={setSelectedCard} />
      )}
      {selectedCard && (
        <Modal item={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </div>
  );
}
