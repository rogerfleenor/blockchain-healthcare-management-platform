import React, { useState, useMemo, useEffect } from 'react';
import './TransactionHistory.css';
import { apiService } from '../services/apiService';

const TransactionHistory = ({ account }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const filteredTransactions = useMemo(() => {
    if (!search) return transactions;
    const q = search.toLowerCase();
    const result = transactions.filter((transaction) =>
      Object.values(transaction).some((value) =>
        String(value).toLowerCase().includes(q)
      )
    );
    console.log('result', result);
    return result;
  }, [transactions, search]);

  // Implement fetchTransactions function
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        // Call apiService.getTransactions with account address if available
        const response = await apiService.getTransactions();
        // Update transactions state
        setTransactions(response.transactions);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [account]);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  const formatDate = (timestamp) => {
    // Format the timestamp to a readable date
    return new Date(timestamp).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="transaction-history-container">
        <div className="loading">Loading transactions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="transaction-history-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="transaction-history-container">
      <div className="transaction-header">
        <h2>Transaction History</h2>
        {account && (<div>
          Filters &nbsp;
          <button className="wallet-filter" onClick={() => setSearch(account)}>
            {formatAddress(account)}
          </button>&nbsp;
          <button className="wallet-filter" onClick={() => setSearch('')}>
            Reset
          </button>
          </div>
        )}
      </div>
      {/* Display transactions list */}
      {/* Show: type, from, to, amount, currency, status, timestamp, blockchainTxHash */}
        <div className="table-wrapper">
          <table className="clean-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Amount</th>
                <th>Currency</th>
                <th>Status</th>
                <th>Timestamp</th>
                <th>Blockchain Tx Hash</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction, index) => (
                <tr className="table-row" key={transaction.id}>
                  <td>{transaction.type}</td>
                  <td>{transaction.from}</td>
                  <td>{transaction.to}</td>
                  <td>{transaction.amount}</td>
                  <td>{transaction.currency}</td>
                  <td>{transaction.status}</td>
                  <td>{formatDate(transaction.timestamp)}</td>
                  <td>{transaction.blockchainTxHash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
};

export default TransactionHistory;
