import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardStats from '../components/DashboardStats';
import ShoeRepairForm from '../components/ShoeRepairForm';
import ExpenseForm from '../components/ExpenseForm';
import Reports from '../components/Reports';
import '../styles/dashboard.css';

function Dashboard({ token, onLogout }) {
  const [activePage, setActivePage] = useState('overview');

  return (
    <div className="dashboard-container">
      <Sidebar setActivePage={setActivePage} onLogout={onLogout} />
      <div className="dashboard-content">
        {activePage === 'overview' && <DashboardStats token={token} />}
        {activePage === 'repair' && <ShoeRepairForm token={token} />}
        {activePage === 'expense' && <ExpenseForm token={token} />}
        {activePage === 'reports' && <Reports token={token} />}
      </div>
    </div>
  );
}

export default Dashboard;