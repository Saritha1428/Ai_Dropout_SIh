import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaIdCard, FaEnvelope, FaPhone, FaBuilding, FaCalendarAlt, FaUserEdit } from 'react-icons/fa';
import EditProfileModal from '../common/EditProfileModal';
import './StudentProfile.css';

const StudentProfile = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = {
          personalInfo: {
            name: "Alex Doe",
            course: "Computer Science - Year 3",
            rollNo: "B-12345",
            email: "alex.doe@example.com",
            phone: "123-456-7890",
            department: "Computer Science",
            currentYear: "3",
            profilePic: "https://via.placeholder.com/150"
          },
          attendanceHistory: [
            { subject: 'Data Structures', attended: 35, total: 40 },
            { subject: 'Algorithms', attended: 38, total: 40 },
            { subject: 'Database Systems', attended: 25, total: 35 },
            { subject: 'Operating Systems', attended: 36, total: 38 },
            { subject: 'Networks', attended: 31, total: 32 },
          ],
          marksPerformance: [
            { subject: 'Data Structures', test: 'Midterm 1', score: 85, max: 100 },
            { subject: 'Algorithms', test: 'Midterm 1', score: 92, max: 100 },
            { subject: 'Database Systems', test: 'Midterm 1', score: 76, max: 100 },
            { subject: 'Operating Systems', test: 'Midterm 1', score: 88, max: 100 },
          ]
        };
        
        setProfileData(mockData);
        setEditForm(mockData.personalInfo);
      } catch (err) {
        console.error('Error fetching profile data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) {
      setEditForm(profileData.personalInfo);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      setSaving(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setProfileData(prev => ({
        ...prev,
        personalInfo: editForm
      }));
      
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Error updating profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className="student-profile-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profileData) return null;

  return (
    <div className="student-profile-page">
      <div className="page-header">
        <h1>Student Profile</h1>
      </div>
      <div className="student-profile">
        {/* Personal Info Card */}
        <div className="profile-card personal-info-card">
          <div className="info-header">
            <img src={profileData.personalInfo.profilePic} alt="Profile" className="profile-pic" />
            <div className="info-header-text">
              <h2>{profileData.personalInfo.name}</h2>
              <p>{profileData.personalInfo.course}</p>
            </div>
            <button className="edit-icon-btn" onClick={handleEditToggle}><FaUserEdit /></button>
          </div>
          <div className="info-grid">
            <div className="info-item">
              <FaIdCard className="info-icon" />
              <div>
                <span>Roll Number</span>
                <p>{profileData.personalInfo.rollNo}</p>
              </div>
            </div>
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <span>Email</span>
                <p>{profileData.personalInfo.email}</p>
              </div>
            </div>
            <div className="info-item">
              <FaPhone className="info-icon" />
              <div>
                <span>Phone</span>
                <p>{profileData.personalInfo.phone}</p>
              </div>
            </div>
            <div className="info-item">
              <FaBuilding className="info-icon" />
              <div>
                <span>Department</span>
                <p>{profileData.personalInfo.department}</p>
              </div>
            </div>
            <div className="info-item">
              <FaCalendarAlt className="info-icon" />
              <div>
                <span>Current Year</span>
                <p>{profileData.personalInfo.currentYear}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance History Card */}
        <div className="profile-card attendance-card">
          <h3>Attendance History</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Attended</th>
                  <th>Total</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {profileData.attendanceHistory.map(item => {
                  const percentage = (item.attended / item.total) * 100;
                  return (
                    <tr key={item.subject}>
                      <td>{item.subject}</td>
                      <td>{item.attended}</td>
                      <td>{item.total}</td>
                      <td>
                        <div className="progress-bar-container">
                          <span>{percentage.toFixed(0)}%</span>
                          <div className="progress-bar">
                            <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Marks & Performance Card */}
        <div className="profile-card marks-card">
          <h3>Marks & Performance</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Test</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {profileData.marksPerformance.map(item => (
                  <tr key={item.subject + item.test}>
                    <td>{item.subject}</td>
                    <td>{item.test}</td>
                    <td>
                      <span className="score-badge">{item.score} / {item.max}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="summary-btn" onClick={() => navigate('/result')}>Generate Performance Summary</button>
        </div>

        <EditProfileModal 
          isOpen={isEditing}
          onClose={handleEditToggle}
          profileData={editForm}
          onSave={handleSaveProfile}
          handleInputChange={handleInputChange}
          saving={saving}
        />
      </div>
    </div>
  );
};

export default StudentProfile;
