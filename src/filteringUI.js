// ...existing code...
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const FilterUI = ({ onApply } = {}) => {
  const [agency, setAgency] = useState('');
  const [status, setStatus] = useState('');
  const [date, setDate] = useState(null);

  const handleApply = () => {
    const filters = {
      agency: agency || null,
      status: status || null,
      date: date || null,
    };
    if (typeof onApply === 'function') {
      onApply(filters);
    } else {
      // fallback: log filters for debugging
      // Remove or replace with real handler in parent component
      // console.log('Applied filters:', filters);
    }
  };

  return (
    <div className="filter-ui">
      <select value={agency} onChange={(e) => setAgency(e.target.value)}>
        <option value="">Select Agency</option>
        <option value="NASA">NASA</option>
        <option value="DoD">DoD</option>
      </select>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">Select Status</option>
        <option value="Open">Open</option>
        <option value="Closed">Closed</option>
      </select>

      <DatePicker
        selected={date}
        onChange={(d) => setDate(d)}
        placeholderText="Select Date"
        isClearable
      />

      <button type="button" onClick={handleApply}>Apply Filters</button>
    </div>
    
  );
  
};

export default FilterUI;
// ...existing code...
useEffect(() => {
  axios.get('http://localhost:3000/contracts?agency=NASA')
    .then(res => console.log(res.data))
    .catch(err => console.error(err));
}, []);