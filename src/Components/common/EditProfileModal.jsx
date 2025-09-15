import React from 'react';
import './EditProfileModal.css';

const EditProfileModal = ({ isOpen, onClose, profileData, onSave, handleInputChange, saving }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Profile</h2>
        <div className="edit-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={profileData.name} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={profileData.email} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="text" name="phone" value={profileData.phone} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Department</label>
            <input type="text" name="department" value={profileData.department} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Current Year</label>
            <input type="text" name="currentYear" value={profileData.currentYear} onChange={handleInputChange} />
          </div>
        </div>
        <div className="modal-actions">
          <button onClick={onSave} className="save-btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button onClick={onClose} className="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
