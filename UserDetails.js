import React from 'react';
import './UserDetails.css';

export default function UserDetails({ userData, onLogout }) {
  if (!userData) {
    return (
      <div className="user-details-container">
        <h2>Loading user details...</h2>
      </div>
    );
  }

  return (
    <div className="user-details-container">
      <div className="user-details-card">
        <h2>Patient Dashboard</h2>
        <div className="details-section">
          <h3>Personal Information</h3>
          <div className="detail-row">
            <span className="detail-label">Full Name:</span>
            <span className="detail-value">{userData.fullName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Age:</span>
            <span className="detail-value">{userData.age} years</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Blood Group:</span>
            <span className="detail-value">{userData.bloodGroup}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{userData.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">{userData.phoneNumber}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Username:</span>
            <span className="detail-value">{userData.username}</span>
          </div>
        </div>

        <div className="details-section">
          <h3>Medical Information</h3>
          <div className="detail-row">
            <span className="detail-label">Diagnosis:</span>
            <span className="detail-value">{userData.diagnosis || 'No diagnosis recorded'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Patient ID:</span>
            <span className="detail-value">#{userData.id}</span>
          </div>
        </div>

        {userData.blockchainData && (
          <div className="details-section blockchain-section">
            <h3>Blockchain Record</h3>
            <div className="detail-row">
              <span className="detail-label">Stored on Blockchain:</span>
              <span className="detail-value success">✓ Verified</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Blockchain Age:</span>
              <span className="detail-value">
                {userData.blockchainData.age > 0 ? userData.blockchainData.age : 'Not stored'}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Blockchain Blood Group:</span>
              <span className="detail-value">
                {userData.blockchainData.bloodGroup || 'Not stored'}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Blockchain Diagnosis:</span>
              <span className="detail-value">
                {userData.blockchainData.diagnosis || 'Not stored'}
              </span>
            </div>
          </div>
        )}

        <div className="button-container">
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
