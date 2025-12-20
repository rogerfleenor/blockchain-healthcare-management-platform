import React, { useState, useEffect } from 'react';
import './PatientDetail.css';
import { apiService } from '../services/apiService';

const PatientDetail = ({ patientId, onBack }) => {
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const showPatientKeys = ['name', 'email', 'dateOfBirth', 'gender', 'phone', 'address', 'walletAddress'];
  const showRecordKeys = ['type', 'title', 'date', 'doctor', 'hospital', 'status'];

  // Implement fetchPatientData function
  // This should fetch both patient details and their records
  useEffect(() => {
    const fetchPatientData = async () => {
      setLoading(true);
      try {
        // Fetch patient data using apiService.getPatient(patientId)
        const patientResponse = await apiService.getPatient(patientId);
        setPatient(patientResponse);
        // Fetch patient records using apiService.getPatientRecords(patientId)
        const recordsResponse = await apiService.getPatientRecords(patientId);
        // Update state with fetched data
        setRecords(recordsResponse.records);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (patientId) {
      fetchPatientData();
    }
  }, [patientId]);

  if (loading) {
    return (
      <div className="patient-detail-container">
        <div className="loading">Loading patient details...</div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="patient-detail-container">
        <div className="error">Error loading patient: {error || 'Patient not found'}</div>
        <button onClick={onBack} className="back-btn">Back to List</button>
      </div>
    );
  }

  return (
    <div className="patient-detail-container">
      <div className="patient-detail-header">
        <button onClick={onBack} className="back-btn">← Back to List</button>
      </div>

      <div className="patient-detail-content">
        {/* Display patient information */}
        {/* Show: name, email, dateOfBirth, gender, phone, address, walletAddress */}
        <div className="patient-info-section">
          <h2>Patient Information</h2>
            <div className="table-wrapper">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Birth</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Wallet</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="table-row">
                    {Object.entries(patient).map(([key, value]) => {
                      if (showPatientKeys.includes(key)) {
                        return <td>{value}</td>;
                      } 
                      })}
                  </tr>
                </tbody>
              </table>
          </div>
        </div>

        {/* Display patient records */}
        {/* Show list of medical records with: type, title, date, doctor, hospital, status */}
        <div className="patient-records-section">
          <h2>Medical Records ({records.length})</h2>
            <div className="table-wrapper">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Doctor</th>
                    <th>Hospital</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record, index) => (
                    <tr className="table-row">
                      {Object.entries(record).map(([key, value]) => {
                        if (showRecordKeys.includes(key)) {
                          return <td>{value}</td>;
                        }
                        return null;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;


