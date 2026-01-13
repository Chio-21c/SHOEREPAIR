import React, { useState } from 'react';
import '../styles/expenses.css';

function ExpenseForm({ token }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'expense', amount, description }),
    });
    if (res.ok) {
      alert('Expense recorded successfully');
      setDescription('');
      setAmount('');
    }
  };

  return (
    <div className="form-container">
      <h2>Record Expense</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Save Expense</button>
      </form>
    </div>
  );
}

export default ExpenseForm;