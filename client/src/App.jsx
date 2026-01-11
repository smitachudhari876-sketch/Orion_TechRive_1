import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GetStarted from './pages/GetStarted';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

import LeaveSelectRole from './pages/modules/Leave/LeaveSelectRole';
import LeaveStudent from './pages/modules/Leave/LeaveStudent';
import LeaveAuthority from './pages/modules/Leave/LeaveAuthority';
import LeaveSecurity from './pages/modules/Leave/LeaveSecurity';

import Food from './pages/modules/Food/Food';
import Team from './pages/modules/Team/Team';
import Notes from './pages/modules/Notes/Notes';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GetStarted />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Modules */}
        <Route path="/leave" element={<LeaveSelectRole />} />
        <Route path="/leave/student" element={<LeaveStudent />} />
        <Route path="/leave/authority" element={<LeaveAuthority />} />
        <Route path="/leave/security" element={<LeaveSecurity />} />

        <Route path="/food" element={<Food />} />
        <Route path="/team" element={<Team />} />
        <Route path="/notes" element={<Notes />} />
      </Routes>
    </Router>
  );
}

export default App;
