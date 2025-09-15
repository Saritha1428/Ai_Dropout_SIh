import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentDashboard.css';
import { Doughnut } from 'react-chartjs-2';

const CircularProgress = ({ percentage, color, size = 120 }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="circular-progress" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
        />
      </svg>
      <div className="progress-text">
        <span className="progress-percentage">{percentage}%</span>
        <span className="progress-label">Risk</span>
      </div>
    </div>
  );
};

const WeeklyProgressChart = ({ studentData }) => (
  <Doughnut
    data={{
      labels: studentData.weeklyProgress.labels,
      datasets: [{
        data: studentData.weeklyProgress.data,
        backgroundColor: studentData.weeklyProgress.colors,
        borderWidth: 1
      }]
    }}
    options={{
      responsive: true,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }}
  />
);

const FeesStatus = ({ studentData }) => (
  <div className="fees-card">
    <h2>Fees Status</h2>
    <div className="fees-progress">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${studentData.feesStatus.paidPercentage}%` }}
        ></div>
      </div>
      <span>{studentData.feesStatus.paidPercentage}% Paid</span>
    </div>
    <div className="fees-details">
      <div className="fee-item">
        <span>Total Fees:</span>
        <span>₹{studentData.feesStatus.totalFees.toLocaleString()}</span>
      </div>
      <div className="fee-item">
        <span>Paid:</span>
        <span className="paid">₹{studentData.feesStatus.paidAmount.toLocaleString()}</span>
      </div>
      <div className="fee-item">
        <span>Balance:</span>
        <span className="balance">₹{(studentData.feesStatus.totalFees - studentData.feesStatus.paidAmount).toLocaleString()}</span>
      </div>
      <div className="fee-item">
        <span>Due Date:</span>
        <span>{studentData.feesStatus.dueDate}</span>
      </div>
    </div>
  </div>
);

const StudentDashboard = () => {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = {
          id: "STU2024001",
          name: "John Doe",
          email: "john.doe@university.edu",
          riskLevel: "medium",
          riskScore: 65,
          xpPoints: 1250,
          level: 3,
          lecturer: "Dr. Smith",
          feesStatus: {
            totalFees: 50000,
            paidAmount: 35000,
            paidPercentage: 70,
            dueDate: "2025-10-15"
          },
          weeklyProgress: {
            labels: ['Lectures', 'Assignments', 'Quizzes', 'Reading'],
            data: [40, 60, 30, 20],
            colors: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0']
          },
          badges: [
            { id: 1, name: "Attendance Star", icon: "⭐", earned: true },
            { id: 2, name: "Assignment Hero", icon: "🏆", earned: true },
            { id: 3, name: "Quiz Master", icon: "🎯", earned: false },
            { id: 4, name: "Perfect Week", icon: "💯", earned: false }
          ],
          recentActivity: [
            { id: 1, title: "Submitted Math Assignment", time: "2 hours ago", icon: "📝" },
            { id: 2, title: "Attended Physics Lecture", time: "1 day ago", icon: "📚" },
            { id: 3, title: "Completed Quiz - Chemistry", time: "2 days ago", icon: "🧪" }
          ]
        };
        
        setStudentData(mockData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  const getRiskConfig = (riskLevel) => {
    const configs = {
      low: {
        color: '#22c55e',
        bgColor: 'rgba(34, 197, 94, 0.1)',
        icon: '🟢',
        title: 'Low Risk',
        message: "Great job! You're on track with your studies.",
        showAlert: false
      },
      medium: {
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.1)',
        icon: '🟡',
        title: 'Medium Risk',
        message: "⚠ You're flagged at Medium Risk due to declining attendance. Request counseling now.",
        showAlert: true
      },
      high: {
        color: '#ef4444',
        bgColor: 'rgba(239, 68, 68, 0.1)',
        icon: '🔴',
        title: 'High Risk',
        message: "🚨 High risk detected! Immediate counseling recommended to get back on track.",
        showAlert: true
      }
    };
    return configs[riskLevel] || configs.low;
  };

  const handleCounselingRequest = () => {
    navigate('/counseling-request');
  };

  if (loading) {
    return (
      <div className="student-dashboard">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-dashboard">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2>Error loading dashboard</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  if (!studentData) return null;

  const riskConfig = getRiskConfig(studentData.riskLevel);

  return (
    <div className="student-dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Student Dashboard</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li className="active">
              <span className="nav-icon">📊</span>
              <span>Dashboard</span>
            </li>
            <li>
              <span className="nav-icon">👤</span>
              <span>Profile</span>
            </li>
            <li>
              <span className="nav-icon">📅</span>
              <span onClick={() => navigate('/attendance')}>Attendance</span>
            </li>
            <li>
              <span className="nav-icon">⚠️</span>
              <span>Risk Prediction</span>
            </li>
            <li>
              <span className="nav-icon">💬</span>
              <span>Counseling Request</span>
            </li>
            <li>
              <span className="nav-icon">🎮</span>
              <span>Gamification</span>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Welcome back, {studentData.name}!</h1>
            <p>Here's your academic overview</p>
          </div>
        </div>

        <div className="dashboard-content">
          {/* Info Boxes Container */}
          <div className="info-boxes-container">
            <div className="info-box">
              <div className="info-icon green-icon"></div>
              <div className="info-content">
                <div className="info-number">{studentData.lecturer}</div>
                <div className="info-label">Lecturer</div>
              </div>
            </div>
          </div>
          
          {/* Risk Alert - Conditional Rendering */}
          {riskConfig.showAlert && (
            <div 
              className={`alert-card ${studentData.riskLevel}-risk`}
              style={{ 
                borderLeftColor: riskConfig.color, 
                backgroundColor: riskConfig.bgColor 
              }}
            >
              <div className="alert-header">
                <span className="alert-icon">{riskConfig.icon}</span>
                <h3>{riskConfig.title}</h3>
              </div>
              <div className="alert-content">
                <p>{riskConfig.message}</p>
                <button 
                  className="counseling-btn"
                  onClick={handleCounselingRequest}
                  style={{ backgroundColor: riskConfig.color }}
                >
                  Request Counseling
                </button>
              </div>
            </div>
          )}

          <div className="dashboard-grid">
            {/* Fees Status */}
            <div className="dashboard-card">
              <FeesStatus studentData={studentData} />
            </div>

            {/* Weekly Progress */}
            <div className="dashboard-card">
              <h2>Weekly Progress</h2>
              <div style={{height: '300px'}}>
                <WeeklyProgressChart studentData={studentData} />
              </div>
            </div>

            {/* Dropout Risk Prediction */}
            <div className="dashboard-card risk-card">
              <h2>Dropout Risk Assessment</h2>
              <div className="risk-content">
                <div className="risk-visual">
                  <CircularProgress 
                    percentage={studentData.riskScore} 
                    color={riskConfig.color}
                  />
                </div>
                <div className="risk-details">
                  <div className="risk-level">
                    <span className="risk-icon">{riskConfig.icon}</span>
                    <span 
                      className="risk-text" 
                      style={{ color: riskConfig.color }}
                    >
                      {riskConfig.title}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gamification Stats */}
            <div className="dashboard-card gamification-card">
              <h2>Gamification Stats</h2>
              <div className="gamification-content">
                {/* XP Points */}
                <div className="xp-section">
                  <div className="xp-display">
                    <span className="xp-icon">⭐</span>
                    <div className="xp-info">
                      <span className="xp-points">{studentData.xpPoints.toLocaleString()}</span>
                      <span className="xp-label">XP Points - Level {studentData.level}</span>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="badges-section">
                  <h3>Badges Unlocked</h3>
                  <div className="badges-grid">
                    {studentData.badges.map(badge => (
                      <div 
                        key={badge.id} 
                        className={`badge ${badge.earned ? 'earned' : 'locked'}`}
                        title={badge.name}
                      >
                        <span className="badge-icon">{badge.icon}</span>
                        <span className="badge-name">{badge.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="dashboard-card activity-card">
              <h2>Recent Activity</h2>
              <div className="activity-list">
                {studentData.recentActivity.map(activity => (
                  <div key={activity.id} className="activity-item">
                    <span className="activity-icon">{activity.icon}</span>
                    <div className="activity-details">
                      <span className="activity-title">{activity.title}</span>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;