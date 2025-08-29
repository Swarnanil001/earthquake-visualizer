
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import EarthquakeMap from './components/EarthquakeMap';

export default function App() {
  const [earthquakeData, setEarthquakeData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState(null);

  // Fetch earthquake data once on mount
  useEffect(() => {
    fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setEarthquakeData(data.features);
        setFilteredData(data.features);
      })
      .catch(err => console.error('Fetching earthquakes failed', err));
  }, []);

  // Apply filtering whenever searchTerm, filters, or data changes
  useEffect(() => {
    let result = earthquakeData;

    // 🔍 Search filter
    if (searchTerm) {
      result = result.filter(feature =>
        feature.properties.place.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 🎛 Filters
    if (filters) {
      const now = Date.now();

      result = result.filter(f => {
        const mag = f.properties.mag ?? 0;
        const depth = f.geometry.coordinates[2] ?? 0;
        const sig = f.properties.sig ?? 0;
        const type = f.properties.type ?? '';
        const time = f.properties.time;

        if (mag < filters.minMag || mag > filters.maxMag) return false;
        if (depth < filters.minDepth || depth > filters.maxDepth) return false;
        if (sig < filters.minSig) return false;

        // time filter (days)
        if (filters.timeRange) {
          const days = Number(filters.timeRange);
          const cutoff = now - days * 24 * 60 * 60 * 1000;
          if (time < cutoff) return false;
        }

        if (filters.type && filters.type !== type) return false;

        return true;
      });
    }

    setFilteredData(result);
  }, [searchTerm, filters, earthquakeData]);

  const toggleFilter = () => setFilterOpen(prev => !prev);

  const handleApplyFilters = (f) => setFilters(f);
  const handleClearFilters = () => setFilters(null);

  // Extract unique places for autocomplete from earthquake data
  const places = Array.from(new Set(earthquakeData.map(feature => feature.properties.place)));

  return (
    <div className="container-fluid p-0 vh-100 d-flex flex-column">
      <Header
        places={places}
        toggleFilter={toggleFilter}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />
      <div className="flex-grow-1 d-flex flex-column flex-md-row overflow-hidden">
        <div
          className={`bg-light border-end p-3 overflow-auto ${filterOpen ? 'd-block' : 'd-none d-md-block'}`}
          style={{ width: 300 }}
        >
          <FilterPanel onApply={handleApplyFilters} onClear={handleClearFilters} />
        </div>
        <div className="flex-grow-1" style={{ minHeight: 0 }}>
          <EarthquakeMap earthquakes={filteredData} searchTerm={searchTerm} />
        </div>
      </div>
    </div>
  );
}
