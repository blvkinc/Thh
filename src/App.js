import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import UsersPage from './pages/UsersPage';
import BookingsPage from './pages/BookingsPage';
import FinancesPage from './pages/FinancesPage';
import ContentPage from './pages/ContentPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import './App.css';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <Router>
      <div className="app">
        <Header onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <div className="app-body">
          <Sidebar collapsed={sidebarCollapsed} />
          <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users/*" element={<UsersPage />} />
              <Route path="/bookings/*" element={<BookingsPage />} />
              <Route path="/finances/*" element={<FinancesPage />} />
              <Route path="/content/*" element={<ContentPage />} />
              <Route path="/analytics/*" element={<AnalyticsPage />} />
              <Route path="/settings/*" element={<SettingsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;