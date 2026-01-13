import React, { useState } from 'react';
import '../styles/Shoerepair.css';

function ShoeRepairForm({ token }) {
  const [shoeType, setShoeType] = useState('');
  const [repairType, setRepairType] = useState('');
  const [cost, setCost] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'income', amount: cost, description: `${shoeType} - ${repairType}` }),
    });
    if (res.ok) {
      alert('Repair recorded successfully');
      setShoeType('');
      setRepairType('');
      setCost('');
    }
  };

  return (
    <div className="form-container">
      <h2>Record Shoe Repair</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Shoe Type"
          value={shoeType}
          onChange={(e) => setShoeType(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Repair Type"
          value={repairType}
          onChange={(e) => setRepairType(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Cost"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          required
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default ShoeRepairForm;
