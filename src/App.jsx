import React, { useState } from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Lightbox from './components/Lightbox';
import { memories } from './data/memories';

function App() {
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [selectedYear, setSelectedYear] = useState('All');

  // Extract unique years and sort them descending
  const years = ['All', ...new Set(memories.map(m => m.year))].sort((a, b) => {
    if (a === 'All') return -1;
    if (b === 'All') return 1;
    return b - a;
  });

  // Ensure memories are sorted by ID as requested
  const sortedMemories = [...memories].sort((a, b) => a.id - b.id);

  const filteredMemories = selectedYear === 'All'
    ? sortedMemories
    : sortedMemories.filter(m => m.year === selectedYear);

  const HeaderContent = (
    <>
      <Hero />
      <div style={{
        padding: '0 2rem 1rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value === 'All' ? 'All' : Number(e.target.value))}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            background: 'var(--bg-tertiary)',
            color: 'white',
            border: '1px solid var(--card-border)',
            fontSize: '1rem',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
        <div style={{ color: 'var(--text-secondary)', alignSelf: 'center' }}>
          {filteredMemories.length} Memories
        </div>
      </div>
    </>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Timeline
        memories={filteredMemories}
        onMemoryClick={setSelectedMemory}
        headerContent={HeaderContent}
      />
      <Lightbox
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}

export default App;
