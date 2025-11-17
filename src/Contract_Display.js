// src/ContractCard.js
import React from 'react';

function ContractCard({ contract }) {
  return (
    <div className="contract-card">
      <h3>{contract.title}</h3>
      <p><strong>Agency:</strong> {contract.agency}</p>
      <p><strong>Status:</strong> {contract.status}</p>
      <p><strong>Value:</strong> ${contract.value.toLocaleString()}</p>
      <p><strong>Deadline:</strong> {contract.deadline}</p>
    </div>
  );
}

export default ContractCard;