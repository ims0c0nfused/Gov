import React from 'react';

function FilterUI() {
  return (
    <div>
      <label>Filter by Status:</label>
      <select>
        <option>All</option>
        <option>Active</option>
        <option>Expired</option>
      </select>
    </div>
  );
}

export default FilterUI;