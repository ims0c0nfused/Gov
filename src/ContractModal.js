import React from 'react';
import './ContractModal.css';

function ContractModal({ contract, onClose }) {
  if (!contract) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <h2>{contract.title || contract.id}</h2>
        <div className="modal-details">
          <div className="detail-row">
            <span className="label">ID:</span>
            <span className="value">{contract.id}</span>
          </div>
          <div className="detail-row">
            <span className="label">Agency:</span>
            <span className="value">{contract.agency}</span>
          </div>
          <div className="detail-row">
            <span className="label">Status:</span>
            <span className={`badge status-${(contract.status || '').toLowerCase()}`}>
              {contract.status}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">Value:</span>
            <span className="value">${Number(contract.value || 0).toLocaleString()}</span>
          </div>
          <div className="detail-row">
            <span className="label">Deadline:</span>
            <span className="value">{contract.deadline ? new Date(contract.deadline).toLocaleDateString() : 'N/A'}</span>
          </div>
          <div className="detail-row">
            <span className="label">Last Updated:</span>
            <span className="value">{contract.lastUpdated ? new Date(contract.lastUpdated).toLocaleDateString() : 'N/A'}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-primary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default ContractModal;