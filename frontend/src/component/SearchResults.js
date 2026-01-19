import React from 'react';
import { useLocation } from 'react-router-dom';

export default function SearchResults() {
  const query = new URLSearchParams(useLocation().search).get('q');

  return (
    <div className="container mt-5">
      <h3>
        Search results for: <strong>{query}</strong>
      </h3>
      {/* Later: map filtered products here */}
    </div>
  );
}