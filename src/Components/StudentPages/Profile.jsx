import React from 'react';
import './Profile.css';

const StudentProfile = ({ profilePic, onProfilePicChange }) => {
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onProfilePicChange(event.target.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Student Profile</h2>
        <img src={profilePic} alt="Student Profile" className="profile-pic-large" />
        <input type="file" accept="image/*" onChange={handleImageChange} id="profile-pic-upload" style={{ display: 'none' }} />
        <label htmlFor="profile-pic-upload" className="upload-button">Change Picture</label>
      </div>
    </div>
  );
};

export default StudentProfile;
