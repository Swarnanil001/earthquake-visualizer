import React, { useState, useEffect, useRef } from "react";
import { Funnel, Search } from "lucide-react"; // lightweight icons

export default function Header({ places = [], toggleFilter, searchTerm, onSearch }) {
  const [input, setInput] = useState(searchTerm || "");
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef(null);

  // keep input in sync with App's searchTerm
  useEffect(() => {
    setInput(searchTerm || "");
  }, [searchTerm]);

  useEffect(() => {
    if (!input.trim()) {
      setFilteredPlaces([]);
      setShowDropdown(false);
      return;
    }

    const filtered = places
      .filter((place) => place.toLowerCase().includes(input.toLowerCase()))
      .slice(0, 10);

    setFilteredPlaces(filtered);
    setShowDropdown(filtered.length > 0);
  }, [input, places]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(place) {
    setInput(place);
    setShowDropdown(false);
    if (onSearch) onSearch(place);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && onSearch) {
      onSearch(input);
      setShowDropdown(false);
    }
  }

  return (
    <header
      className="px-4 py-3 d-flex flex-column flex-md-row align-items-center justify-content-between gap-3"
      ref={containerRef}
      style={{
        background: "linear-gradient(135deg, #6a11cb 0%, #6997e5ff 100%)",
        color: "white",
        borderRadius: "0 0 8px 8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      {/* Title */}
     <h2 className="font-bold text-4xl text-gray-800 tracking-wide" style={{ fontFamily: "Montserrat, sans-serif" }}>
  Earthquake Visualizer
</h2>

      {/* Search box */}
      <div className="flex-grow-1 position-relative" style={{ maxWidth: "420px" }}>
        <div className="input-group shadow-sm rounded-pill overflow-hidden">
          <span className="input-group-text bg-white border-0">
            <Search size={18} className="text-muted" />
          </span>
          <input
            type="search"
            className="form-control border-0"
            placeholder="Search by place..."
            aria-label="Search Earthquake place"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => filteredPlaces.length > 0 && setShowDropdown(true)}
            autoComplete="off"
            style={{ borderRadius: "0 50px 50px 0" }}
          />
        </div>

        {showDropdown && (
          <ul
            className="list-group position-absolute w-100 shadow-sm"
            style={{
              maxHeight: "220px",
              overflowY: "auto",
              zIndex: 2000,
              borderRadius: "12px",
              marginTop: "4px",
            }}
          >
            {filteredPlaces.map((place, idx) => (
              <li
                key={idx}
                className="list-group-item list-group-item-action"
                style={{ cursor: "pointer" }}
                onMouseDown={() => handleSelect(place)}
              >
                {place}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Filters toggle (mobile only) */}
      <button
        type="button"
        className="btn btn-light btn-sm d-md-none rounded-circle shadow-sm"
        onClick={toggleFilter}
        aria-label="Toggle Filter Panel"
      >
        <Funnel size={18} />
      </button>
    </header>
  );
}
