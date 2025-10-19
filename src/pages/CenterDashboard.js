import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import CenterOverview from '../components/center-dashboard/CenterOverview';
import BookingCalendar from '../components/center-dashboard/BookingCalendar';
import TherapistManagement from '../components/center-dashboard/TherapistManagement';
import EarningsReports from '../components/center-dashboard/EarningsReports';
import CenterProfile from '../components/center-dashboard/CenterProfile';
import './CenterDashboard.css';

const CenterDashboard = () => {
  return (
    <div className="center-dashboard">
      <Routes>
        <Route path="/" element={<CenterOverview />} />
        <Route path="/bookings" element={<BookingCalendar />} />
        <Route path="/therapists" element={<TherapistManagement />} />
        <Route path="/earnings" element={<EarningsReports />} />
        <Route path="/profile" element={<CenterProfile />} />
      </Routes>
    </div>
  );
};

export default CenterDashboard;