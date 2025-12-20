import React, { useState, useEffect } from 'react';
import './PatientList.css';
import { apiService } from '../services/apiService';

const PatientList = ({ onSelectPatient }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  // TODO: Implement the fetchPatients function
  // This function should:
  // 1. Call apiService.getPatients with appropriate parameters (page, limit, search)
  // 2. Update the patients state with the response data
  // 3. Update the pagination state
  // 4. Handle loading and error states
  const fetchPatients = async () => {
    // Your implementation here
    setLoading(true);
    try {
      // TODO: Call API and update state
      setLoading(true);
      const response = await apiService.getPatients(1, 10, searchTerm);
      setPatients(response.patients);
      // console.log('response.patients', response.patients);
      setPagination(response.pagination);
      setError(null);   
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [currentPage, searchTerm]);

  // TODO: Implement search functionality
  // Add a debounce or handle search input changes
  const handleSearch = (e) => {
    // Your implementation here
  };

  if (loading) {
    return (
      <div className="patient-list-container">
        <div className="loading">Loading patients...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="patient-list-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="patient-list-container">
      <div className="patient-list-header">
        <h2>Patients</h2>
        {/* TODO: Add search input field */}
        <input
          type="text"
          placeholder="Search patients..."
          className="search-input"
          // TODO: Add value, onChange handlers
        />
      </div>

      {/* TODO: Implement patient list display */}
      {/* Map through patients and display them */}
      {/* Each patient should be clickable and call onSelectPatient with patient.id */}
        <div className="table-wrapper">
            <table className="clean-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr
                key={patient.id}
                className="table-row"
                onClick={() => onSelectPatient(patient.id)}>
                  <td>{patient.patientId}</td>
                  <td>{patient.name}</td>
                  <td>{patient.createdAt}</td>
                </tr>
              ))}
            </tbody>
            </table>
        </div>
        {/* <div className="placeholder"> */}
          {/* <p>Patient list will be displayed here</p> */}
          {/* <p>Implement the patient list rendering</p> */}
        {/* </div> */}


      {/* TODO: Implement pagination controls */}
      {/* Show pagination buttons if pagination data is available */}
      {pagination && (
        <div className="pagination">
          {/* Your pagination implementation here */}
        </div>
      )}
    </div>
  );
};

export default PatientList;


