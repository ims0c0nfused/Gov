// src/App.js
import React, { useEffect, useState } from 'react';
import { fetchContracts, sendNotification, exportToCSV } from './api';
import ContractModal from './ContractModal';
import './App.css';

function App() {
  const [contracts, setContracts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dataSource, setDataSource] = useState('unknown');
  const [selectedContract, setSelectedContract] = useState(null);
  const [search, setSearch] = useState('');
  const [notifyStatus, setNotifyStatus] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newContract, setNewContract] = useState({
    id: '',
    title: '',
    agency: '',
    status: 'Open',
    value: '',
    deadline: ''
  });

  const [filters, setFilters] = useState({
    agency: '',
    status: ''
  });

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchContracts();
      const contractList = data.contracts || [];
      setContracts(contractList);
      setFiltered(contractList);
      setDataSource(contractList.length > 0 ? 'backend' : 'local fallback');
    } catch (err) {
      setError('Failed to load contracts. Check console for details.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSearch = (list, searchTerm, filt = filters) => {
    let result = list.slice();
    if (filt.agency) result = result.filter(c => c.agency === filt.agency);
    if (filt.status) result = result.filter(c => c.status === filt.status);

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(c =>
        (c.id || '').toLowerCase().includes(term) ||
        (c.title || '').toLowerCase().includes(term)
      );
    }
    setFiltered(result);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const next = { ...filters, [name]: value };
    setFilters(next);
    applyFiltersAndSearch(contracts, search, next);
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearch(term);
    applyFiltersAndSearch(contracts, term);
  };

  const handleNotify = async () => {
    setNotifyStatus({ type: 'loading', message: 'Sending notification...' });
    try {
      await sendNotification({
        to: 'admin@example.com',
        title: 'Contract Dashboard Update',
        body: `Showing ${filtered.length} contracts`
      });
      setNotifyStatus({ type: 'success', message: 'Notification sent successfully!' });
      setTimeout(() => setNotifyStatus(null), 3000);
    } catch (err) {
      setNotifyStatus({ type: 'error', message: 'Failed to send notification.' });
      setTimeout(() => setNotifyStatus(null), 3000);
    }
  };

  const handleAddContract = (e) => {
    e.preventDefault();
    if (!newContract.id || !newContract.title) {
      alert('Please fill in ID and Title.');
      return;
    }

    const contract = {
      ...newContract,
      value: parseInt(newContract.value) || 0,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    const updated = [...contracts, contract];
    setContracts(updated);
    setFiltered(updated);
    setNewContract({
      id: '',
      title: '',
      agency: '',
      status: 'Open',
      value: '',
      deadline: ''
    });
    setShowAddForm(false);
    setNotifyStatus({ type: 'success', message: 'Contract added successfully!' });
    setTimeout(() => setNotifyStatus(null), 3000);
  };

  // Stats
  const stats = {
    total: contracts.length,
    open: contracts.filter(c => c.status === 'Open').length,
    active: contracts.filter(c => c.status === 'Active').length,
    closed: contracts.filter(c => c.status === 'Closed').length,
    totalValue: contracts.reduce((sum, c) => sum + (Number(c.value) || 0), 0)
  };

  const agencyStats = contracts.reduce((acc, c) => {
    acc[c.agency] = (acc[c.agency] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Government Contract Monitor</h1>
        <div className="header-info">
          <span className="data-source">Data source: {dataSource}</span>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}
      {notifyStatus && (
        <div className={`status-banner ${notifyStatus.type}`}>
          {notifyStatus.message}
        </div>
      )}

      {/* Stats */}
      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Contracts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.open}</div>
          <div className="stat-label">Open</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.closed}</div>
          <div className="stat-label">Closed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">${(stats.totalValue / 1000000).toFixed(1)}M</div>
          <div className="stat-label">Total Value</div>
        </div>
      </div>

      {/* Chart */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Contracts by Agency</h3>
          <div className="bar-chart">
            {Object.entries(agencyStats).map(([agency, count]) => (
              <div key={agency} className="bar-item">
                <div className="bar-label">{agency}</div>
                <div className="bar-container">
                  <div className="bar" style={{ width: `${(count / Math.max(...Object.values(agencyStats), 1)) * 100}%` }}>
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-section">
        <div className="filter-group">
          <h2>Filters</h2>
          <select name="agency" value={filters.agency} onChange={handleFilterChange}>
            <option value="">All Agencies</option>
            <option value="NASA">NASA</option>
            <option value="DoD">DoD</option>
            <option value="Department of Transportation">Department of Transportation</option>
          </select>

          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
            <option value="Active">Active</option>
          </select>

          <input
            type="text"
            placeholder="Search by ID or title..."
            value={search}
            onChange={handleSearch}
          />
        </div>

        <div className="action-group">
          <button className="btn-add" onClick={() => setShowAddForm(true)}>
            ➕ Add Contract
          </button>
          <button className="btn-export" onClick={() => exportToCSV(filtered)}>
            📥 Export CSV
          </button>
          <button className="btn-notify" onClick={handleNotify}>
            🔔 Send Notification
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="form-modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Contract</h2>
            <form onSubmit={handleAddContract}>
              <input type="text" placeholder="Contract ID" value={newContract.id} onChange={(e) => setNewContract({ ...newContract, id: e.target.value })} required />
              <input type="text" placeholder="Contract Title" value={newContract.title} onChange={(e) => setNewContract({ ...newContract, title: e.target.value })} required />
              <input type="text" placeholder="Agency" value={newContract.agency} onChange={(e) => setNewContract({ ...newContract, agency: e.target.value })} />
              <select value={newContract.status} onChange={(e) => setNewContract({ ...newContract, status: e.target.value })}>
                <option value="Open">Open</option>
                <option value="Active">Active</option>
                <option value="Closed">Closed</option>
              </select>
              <input type="number" placeholder="Contract Value" value={newContract.value} onChange={(e) => setNewContract({ ...newContract, value: e.target.value })} />
              <input type="date" value={newContract.deadline} onChange={(e) => setNewContract({ ...newContract, deadline: e.target.value })} />
              <div className="form-actions">
                <button type="submit" className="btn-primary">Add Contract</button>
                <button type="button" className="btn-cancel" onClick={() => setShowAddForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contracts Grid */}
      {loading ? (
        <div className="loading">Loading contracts...</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">No contracts match your filters.</div>
      ) : (
        <>
          <div className="results-header">Showing {filtered.length} contract{filtered.length !== 1 ? 's' : ''}</div>
          <div className="contracts-grid">
            {filtered.map(contract => (
              <div key={contract.id} className="contract-card" onClick={() => setSelectedContract(contract)}>
                <div className="card-header">
                  <h3>{contract.title}</h3>
                  <span className={`badge status-${(contract.status || '').toLowerCase()}`}>{contract.status}</span>
                </div>
                <div className="card-body">
                  <p><strong>ID:</strong> {contract.id}</p>
                  <p><strong>Agency:</strong> {contract.agency}</p>
                  <p><strong>Value:</strong> ${Number(contract.value || 0).toLocaleString()}</p>
                  <p><strong>Deadline:</strong> {contract.deadline ? new Date(contract.deadline).toLocaleDateString() : 'N/A'}</p>
                </div>
                <button className="btn-details" onClick={(e) => { e.stopPropagation(); setSelectedContract(contract); }}>View Details →</button>
              </div>
            ))}
          </div>
        </>
      )}

      <ContractModal contract={selectedContract} onClose={() => setSelectedContract(null)} />

      <footer className="app-footer"><p>Government Contract Monitor © 2025</p></footer>
    </div>
  );
}

export default App;