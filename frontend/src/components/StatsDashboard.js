import React, { useState, useEffect } from 'react';
import './StatsDashboard.css';
import { apiService } from '../services/apiService';

const StatsDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Implement fetchStats function
  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        // Call apiService.getStats()
        const response = await apiService.getStats();
        console.log('Stats response:', response);
        // Update stats state
        setStats(response);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="stats-dashboard-container">
        <div className="loading">Loading statistics...</div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="stats-dashboard-container">
        <div className="error">Error loading statistics: {error || 'No data available'}</div>
      </div>
    );
  }

  return (
    <div className="stats-dashboard-container">
      <h2>Platform Statistics</h2>
      {/* TODO: Display statistics in a nice grid layout */}
      {/* Show: totalPatients, totalRecords, totalConsents, activeConsents, pendingConsents, totalTransactions */}
      <div className="stats-grid">
        {/* Your implementation here */}
        <div className="stat-card">
          <h3>Total Patients</h3>
          <br/>
          <p>{stats.totalPatients}</p>      
        </div>
        <div className="stat-card">
          <h3>Total Records</h3>
          <br/>
          <p>{stats.totalRecords}</p>
        </div>
        <div className="stat-card">
          <h3>Total Consents</h3>
          <br/>
          <p>{stats.totalConsents}</p>
        </div>
        <div className="stat-card">
          <h3>Active Consents</h3>
          <br/>
          <p>{stats.activeConsents}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Consents</h3>
          <br/>
          <p>{stats.pendingConsents}</p>
        </div>
        <div className="stat-card">
          <h3>Total Transactions</h3>
          <br/>
          <p>{stats.totalTransactions}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;


