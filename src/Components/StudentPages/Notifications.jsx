import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Notifications.css';

const Notifications = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const mockRequests = [
          {
            id: 1,
            issueType: 'Academic',
            message: 'Need help with mathematics concepts',
            status: 'pending',
            date: '2024-03-15',
            mentor: 'Dr. Sarah Johnson',
            urgency: 'medium'
          },
          {
            id: 2,
            issueType: 'Personal',
            message: 'Struggling with time management',
            status: 'in_progress',
            date: '2024-03-10',
            mentor: 'Prof. Michael Chen',
            urgency: 'high'
          },
          {
            id: 3,
            issueType: 'Financial',
            message: 'Need information about scholarships',
            status: 'completed',
            date: '2024-03-05',
            mentor: 'Ms. Emily Davis',
            urgency: 'low'
          }
        ];
        
        setRequests(mockRequests);
      } catch (err) {
        console.error('Error fetching requests:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const getStatusConfig = (status) => {
    const configs = {
      pending: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', icon: '⏳', text: 'Pending' },
      in_progress: { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)', icon: '🔄', text: 'In Progress' },
      completed: { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)', icon: '✅', text: 'Completed' }
    };
    return configs[status] || configs.pending;
  };

  const getUrgencyColor = (urgency) => {
    const colors = {
      low: '#22c55e',
      medium: '#f59e0b',
      high: '#ef4444'
    };
    return colors[urgency] || '#6b7280';
  };

  if (loading) {
    return <div className="loading">Loading your requests...</div>;
  }

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div className="header-content">
          <h1>Your Requests</h1>
          <p>View and manage your counseling requests</p>
        </div>
      </div>

      <div className="notifications-content">
        {requests.length === 0 ? (
          <div className="no-requests">
            <div className="no-requests-icon">📭</div>
            <p>No requests found</p>
            <p className="subtext">You haven't made any counseling requests yet.</p>
          </div>
        ) : (
          <div className="requests-list">
            {requests.map((request) => {
              const status = getStatusConfig(request.status);
              const urgencyColor = getUrgencyColor(request.urgency);
              
              return (
                <div key={request.id} className="request-item">
                  <div className="request-header">
                    <div className="request-type">
                      <span className="type-label">{request.issueType}</span>
                      <span 
                        className="urgency-indicator" 
                        style={{ backgroundColor: urgencyColor }}
                        title={`${request.urgency} priority`}
                      />
                    </div>
                    <span 
                      className="status-badge"
                      style={{ 
                        color: status.color, 
                        backgroundColor: status.bg 
                      }}
                    >
                      {status.icon} {status.text}
                    </span>
                  </div>
                  
                  <p className="request-message">{request.message}</p>
                  
                  <div className="request-footer">
                    <div className="request-info">
                      <span className="request-date">
                        Submitted: {request.date}
                      </span>
                      <span className="request-mentor">
                        Mentor: {request.mentor}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="page-footer">
        <button 
          className="back-btn"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Notifications;
