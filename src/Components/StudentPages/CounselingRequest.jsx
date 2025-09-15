import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CounselingRequest.css';

const CounselingRequest = () => {
  const [formData, setFormData] = useState({
    issueType: '',
    message: '',
    urgency: 'medium'
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.issueType || !formData.message.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newRequest = {
        id: Date.now(),
        ...formData,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        mentor: 'Pending Assignment'
      };
      
      // In a real app, you would send this to your backend
      console.log('Submitting request:', newRequest);
      
      setFormData({ issueType: '', message: '', urgency: 'medium' });
      setShowSuccess(true);
      
      setTimeout(() => setShowSuccess(false), 3000);
      
    } catch (err) {
      alert('Error submitting request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="counseling-request">
      <div className="counseling-header">
        <div className="header-content">
          <h1>Counseling Request</h1>
          <p>Submit a new counseling request</p>
        </div>
      </div>

      <div className="counseling-content">
        {/* Success Message */}
        {showSuccess && (
          <div className="success-message">
            <div className="success-icon">✅</div>
            <div className="success-text">
              <h3>Request Submitted Successfully!</h3>
              <p>You can view your request in the Notifications page.</p>
            </div>
          </div>
        )}

        <div className="counseling-card">
          <h2>New Counseling Request</h2>
          <form onSubmit={handleSubmit} className="request-form">
            <div className="form-group">
              <label htmlFor="issueType">Type of Issue *</label>
              <select
                id="issueType"
                name="issueType"
                value={formData.issueType}
                onChange={handleInputChange}
                required
              >
                <option value="">Select an issue type</option>
                <option value="Academic">Academic</option>
                <option value="Personal">Personal</option>
                <option value="Financial">Financial</option>
                <option value="Career">Career Guidance</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Describe your issue *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Please provide details about your issue..."
                required
              />
            </div>

            <div className="form-group">
              <label>Urgency Level</label>
              <div className="urgency-options">
                <label className={`urgency-option ${formData.urgency === 'low' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="urgency"
                    value="low"
                    checked={formData.urgency === 'low'}
                    onChange={handleInputChange}
                  />
                  <span>Low</span>
                </label>
                <label className={`urgency-option ${formData.urgency === 'medium' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="urgency"
                    value="medium"
                    checked={formData.urgency === 'medium'}
                    onChange={handleInputChange}
                  />
                  <span>Medium</span>
                </label>
                <label className={`urgency-option ${formData.urgency === 'high' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="urgency"
                    value="high"
                    checked={formData.urgency === 'high'}
                    onChange={handleInputChange}
                  />
                  <span>High</span>
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="page-footer">
        <button 
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
    </div>
  );
};

export default CounselingRequest;
