const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

import localData from './api.json';

export async function fetchContracts(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.agency) params.append('agency', filters.agency);
    if (filters.status) params.append('status', filters.status);

    const url = `${API_BASE}/contracts${params.toString() ? '?' + params : ''}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Backend fetch failed, using local fallback:', err.message);
    return localData;
  }
}

export async function sendNotification(payload) {
  try {
    const res = await fetch(`${API_BASE}/notify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Notification send failed:', err);
    throw err;
  }
}

export function exportToCSV(contracts) {
  const headers = ['ID', 'Title', 'Agency', 'Status', 'Value', 'Deadline'];
  const rows = contracts.map(c => [
    c.id,
    c.title,
    c.agency,
    c.status,
    `$${c.value.toLocaleString()}`,
    c.deadline
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(r => r.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `contracts_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}