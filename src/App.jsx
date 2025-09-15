import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import StudentDashboard from './Components/studentpages/StudentDashboard';
import StudentProfile from './Components/studentpages/StudentProfile';
import Gamification from './Components/studentpages/Gamification';
import RiskPrediction from './Components/studentpages/RiskPrediction';
import CounselingRequest from './Components/studentpages/CounselingRequest';
import Notifications from './Components/studentpages/Notifications';
import Result from './Components/studentpages/Result';
// import FeesStatus from './Components/StudentPages/FeesStatus';

function App() {
  const [profilePic, setProfilePic] = useState('https://via.placeholder.com/150');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'counseling',
      issueType: 'Academic',
      message: 'Need help with mathematics concepts',
      status: 'pending',
      date: '2024-03-15',
      mentor: 'Dr. Sarah Johnson',
      urgency: 'medium'
    },
    {
      id: 2,
      type: 'counseling',
      issueType: 'Personal',
      message: 'Struggling with time management',
      status: 'in_progress',
      date: '2024-03-10',
      mentor: 'Prof. Michael Chen',
      urgency: 'high'
    }
  ]);

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const handleProfilePicChange = (newPic) => {
    setProfilePic(newPic);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route redirects to student dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Student Pages Routes */}
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/profile" element={<StudentProfile profilePic={profilePic} onProfilePicChange={handleProfilePicChange} />} />
          <Route path="/gamification" element={<Gamification />} />
          <Route path="/risk-prediction" element={<RiskPrediction addNotification={addNotification} />} />
          <Route path="/counseling-request" element={<CounselingRequest />} />
          <Route path="/notifications" element={<Notifications notifications={notifications} />} />
         
          <Route path="/result" element={<Result profilePic={profilePic} />} />
          
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;