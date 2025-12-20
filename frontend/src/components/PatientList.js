import React, { useMemo, useState, useEffect } from 'react';
import './PatientList.css';
import { apiService } from '../services/apiService';
import debounce from "lodash/debounce";

const PatientList = ({ onSelectPatient }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(''); //debounced
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [inputValue, setInputValue] = useState(""); // live search value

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
      const response = await apiService.getPatients(currentPage, 10, searchTerm);
      setPatients(response.patients);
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

  const debouncedSetSearchValue = useMemo(
    () => debounce((val) => {
        setSearchTerm(val);
        setCurrentPage(1); // reset to first page on new search
      }
    , 700),
    []
  );

  const handleSearch = (e) => {
    setInputValue(e.target.value); // update live
    debouncedSetSearchValue(e.target.value); // update search slowly
     // reset to first page on new search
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
          value ={inputValue}
          onChange={handleSearch}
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
          <button
            onClick={() => setCurrentPage(pagination.page - 1)}
            disabled={pagination.page === 1}
          >
            Previous
          </button>
          <span>Page {pagination.page} of {pagination.totalPages}</span>
          <button
            onClick={() => setCurrentPage(pagination.page + 1)}
            disabled={pagination.page === pagination.totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PatientList;


