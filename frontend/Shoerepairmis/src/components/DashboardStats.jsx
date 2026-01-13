import React, { useEffect, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import 'chart.js/auto';
import '../styles/DashboardStats.css';

function DashboardStats({ token }) {
  const [summary, setSummary] = useState({ income: 0, expenses: 0, profit: 0 });

  useEffect(() => {
    const fetchSummary = async () => {
      const res = await fetch('http://localhost:5000/api/transactions/summary/monthly/1/2026');
      const data = await res.json();
      setSummary(data);
    };
    fetchSummary();
  }, []);

  const barData = {
    labels: ['Income', 'Expenses', 'Profit'],
    datasets: [
      {
        label: 'Monthly Summary',
        data: [summary.income, summary.expenses, summary.profit],
        backgroundColor: ['green', 'red', 'blue'],
      },
    ],
  };

  const barOptions = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 1000,   // adjust to expected range
        ticks: { stepSize: 200 }
      }
    }
  };

  const lineData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Profit Trend',
        data: [200, 400, 300, summary.profit],
        borderColor: 'blue',
        fill: false,
      },
    ],
  };

  const lineOptions = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="stats-container">
      <div className="chart-card">
        <h3>Monthly Summary</h3>
        <Bar data={barData} options={barOptions} />
      </div>
      <div className="chart-card">
        <h3>Profit Trend</h3>
        <Line data={lineData} options={lineOptions} />
      </div>
    </div>
  );
}

export default DashboardStats;