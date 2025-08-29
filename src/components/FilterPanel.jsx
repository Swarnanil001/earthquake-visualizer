import React, { useState } from "react";

export default function FilterPanel({ onApply, onClear }) {
  const [minMag, setMinMag] = useState(0);
  const [maxMag, setMaxMag] = useState(10);
  const [minDepth, setMinDepth] = useState(0);
  const [maxDepth, setMaxDepth] = useState(700);
  const [timeRange, setTimeRange] = useState(""); // last N days
  const [minSig, setMinSig] = useState(0);
  const [type, setType] = useState("");

  const handleApply = () => {
    onApply({ minMag, maxMag, minDepth, maxDepth, timeRange, minSig, type });
  };

  const handleClear = () => {
    setMinMag(0);
    setMaxMag(10);
    setMinDepth(0);
    setMaxDepth(700);
    setTimeRange("");
    setMinSig(0);
    setType("");
    onClear();
  };

  return (
    <div className="card shadow-sm border-0" style={{ borderRadius: "12px", background: "#ffffff" }}>
      <div className="card-body">
        <h5 className="card-title mb-3 text-primary fw-bold">Filters</h5>

        {/* Magnitude */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Magnitude Range: <span className="text-dark">{minMag} - {maxMag}</span>
          </label>
          <div className="d-flex gap-2">
            <input
              type="range"
              className="form-range"
              min="0"
              max="10"
              step="0.1"
              value={minMag}
              onChange={(e) => setMinMag(Number(e.target.value))}
            />
            <input
              type="range"
              className="form-range"
              min="0"
              max="10"
              step="0.1"
              value={maxMag}
              onChange={(e) => setMaxMag(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Depth */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Depth Range (km): <span className="text-dark">{minDepth} - {maxDepth}</span>
          </label>
          <div className="d-flex gap-2">
            <input
              type="range"
              className="form-range"
              min="0"
              max="700"
              step="1"
              value={minDepth}
              onChange={(e) => setMinDepth(Number(e.target.value))}
            />
            <input
              type="range"
              className="form-range"
              min="0"
              max="700"
              step="1"
              value={maxDepth}
              onChange={(e) => setMaxDepth(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Time Range */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Time Range:</label>
          <select
            className="form-select"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option value="">All</option>
            <option value="2">Last 2 days</option>
            <option value="5">Last 5 days</option>
            <option value="15">Last 15 days</option>
          </select>
        </div>

        {/* Significance */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Minimum Significance: <span className="text-dark">{minSig}</span>
          </label>
          <input
            type="range"
            className="form-range"
            min="0"
            max="1000"
            step="10"
            value={minSig}
            onChange={(e) => setMinSig(Number(e.target.value))}
          />
        </div>

        {/* Type */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Earthquake Type:</label>
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All</option>
            <option value="earthquake">Earthquake</option>
            <option value="explosion">Explosion</option>
            <option value="quarry blast">Quarry Blast</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-between">
          <button className="btn btn-primary w-50 me-2" onClick={handleApply}>
            Apply Filters
          </button>
          <button className="btn btn-outline-secondary w-50" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
