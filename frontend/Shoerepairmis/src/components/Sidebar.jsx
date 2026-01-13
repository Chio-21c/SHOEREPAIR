import React, { useState } from 'react';
import { MdDashboard, MdBuild, MdAttachMoney, MdAssessment, MdLogout } from 'react-icons/md';
import '../styles/sidebar.css';

function Sidebar({ setActivePage, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`sidebar card-style ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
          ☰
        </button>
        {!collapsed && <h3>Admin Panel</h3>}
      </div>

      <nav className="sidebar-nav">
        <button onClick={() => setActivePage('overview')}>
          <MdDashboard className="icon" /> {!collapsed && <span>Dashboard Overview</span>}
        </button>
        <button onClick={() => setActivePage('repair')}>
          <MdBuild className="icon" /> {!collapsed && <span>Record Shoe Repair</span>}
        </button>
        <button onClick={() => setActivePage('expense')}>
          <MdAttachMoney className="icon" /> {!collapsed && <span>Record Expense</span>}
        </button>
        <button onClick={() => setActivePage('reports')}>
          <MdAssessment className="icon" /> {!collapsed && <span>Reports</span>}
        </button>
      </nav>

      <div className="sidebar-logout">
        <button className="logout-btn" onClick={onLogout}>
          <MdLogout className="icon" /> {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;