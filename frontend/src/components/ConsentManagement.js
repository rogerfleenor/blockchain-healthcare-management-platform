import React, { useState, useEffect } from 'react';
import './ConsentManagement.css';
import { apiService } from '../services/apiService';
import { useWeb3 } from '../hooks/useWeb3';

const ConsentManagement = ({ account }) => {
  const { signMessage } = useWeb3();
  const [consents, setConsents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    purpose: '',
  });

  const showConsentsKeys = ['patientId', 'purpose', 'status', 'createdAt', 'blockchainTxHash'];

  // Implement fetchConsents function
  useEffect(() => {
    const fetchConsents = async () => {
      setLoading(true);
      try {
        // Call apiService.getConsents with appropriate filters
        const response = await apiService.getConsents(formData.patientId, filterStatus);
        // Update consents state  
        setConsents(response.consents);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchConsents();
  }, [filterStatus]);

  // Implement createConsent function
  // 1. Sign a message using signMessage from useWeb3 hook
  // 2. Call apiService.createConsent with the consent data and signature
  // 3. Refresh the consents list
  const handleCreateConsent = async (e) => {
    e.preventDefault();
    if (!account) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      // Implement consent creation with signature
      // 1. Create a message to sign (e.g., "I consent to: {purpose} for patient: {patientId}")
      // 2. Sign the message using signMessage
      const signature = await signMessage(`I consent to: ${formData.purpose} for patient: ${formData.patientId}`);
      // 3. Call apiService.createConsent with patientId, purpose, account, and signature
      await apiService.createConsent({
        patientId: formData.patientId,
        purpose: formData.purpose,
        walletAddress: account,
        signature: signature
      });
      // 4. Refresh consents and reset form
      const response = await apiService.getConsents(formData.patientId, filterStatus);
      setConsents(response.consents);
      setFormData({ patientId: '', purpose: '' });
    } catch (err) {
      alert('Failed to create consent: ' + err.message);
    }
  };

  // Implement updateConsentStatus function
  // This should update a consent's status (e.g., from pending to active)
  const handleUpdateStatus = async (consentId, newStatus) => {
    try {
      // Call apiService.updateConsent to update the status
      await apiService.updateConsent(consentId, {status: newStatus}).then(async () => {
        // Refresh consents list
        const response = await apiService.getConsents(formData.patientId, filterStatus);
        setConsents(response.consents);
      });
     
    } catch (err) {
      alert('Failed to update consent: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="consent-management-container">
        <div className="loading">Loading consents...</div>
      </div>
    );
  }

    if (error) {
    return (
      <div className="consent-management-container">
        <div className="error">Error loading consents: {error}</div>
      </div>
    );
  }

  return (
    <div className="consent-management-container">
      <div className="consent-header">
        <h2>Consent Management</h2>
        <button
          className="create-btn"
          onClick={() => setShowCreateForm(!showCreateForm)}
          disabled={!account}
        >
          {showCreateForm ? 'Cancel' : 'Create New Consent'}
        </button>
      </div>
      {!account && (
        <div className="warning">
          Please connect your MetaMask wallet to manage consents
        </div>
      )}
      {showCreateForm && account && (
        <div className="create-consent-form">
          <h3>Create New Consent</h3>
          <form onSubmit={handleCreateConsent}>
            <div className="form-group">
              <label>Patient ID</label>
              <input
                type="text"
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                required
                placeholder="e.g., patient-001"
              />
            </div>
            <div className="form-group">
              <label>Purpose</label>
              <select
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                required
              >
                <option value="">Select purpose...</option>
                <option value="Research Study Participation">Research Study Participation</option>
                <option value="Data Sharing with Research Institution">Data Sharing with Research Institution</option>
                <option value="Third-Party Analytics Access">Third-Party Analytics Access</option>
                <option value="Insurance Provider Access">Insurance Provider Access</option>
              </select>
            </div>
            <button type="submit" className="submit-btn">
              Sign & Create Consent
            </button>
          </form>
        </div>
      )}
      <div className="consent-filters">
        <button
          className={filterStatus === '' ? 'active' : ''}
          onClick={() => setFilterStatus('')}
        >
          All
        </button>
        <button
          className={filterStatus === 'active' ? 'active' : ''}
          onClick={() => setFilterStatus('active')}
        >
          Active
        </button>
        <button
          className={filterStatus === 'pending' ? 'active' : ''}
          onClick={() => setFilterStatus('pending')}
        >
          Pending
        </button>
      </div>
      {/* Display consents list */}
      <div className="consents-list">
        {/* Map through consents and display them */}
        {/* Show: patientId, purpose, status, createdAt, blockchainTxHash */}
        {/* Add buttons to update status for pending consents */}
        <div className="table-wrapper"> 
          <table className="clean-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Purpose</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Blockchain Tx Hash</th>
              </tr>
            </thead>
            <tbody>
              {consents.map((consent, index) => (
                <tr className="table-row" key={consent.id}>
                  {Object.entries(consent).map(([key, value]) => {
                    if (showConsentsKeys.includes(key)) {
                      if (key === 'status') {
                        return <td>
                          {value === 'active' ? 'Active' : 'Pending'} &nbsp;
                          <label className="switch">
                            <input
                              type="checkbox"
                              checked={value === 'active' ? true : false}
                              onChange={(e) => handleUpdateStatus(consent.id, value === 'active' ? 'pending' : 'active')}
                            />
                            <span className="slider"/>
                          </label>
                        </td>;
                      }
                      return <td>{value}</td>;
                    }
                    return null;
                  })}
                </tr>
              )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ConsentManagement;


