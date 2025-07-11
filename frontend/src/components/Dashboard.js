import React, { useState, useEffect, useRef } from 'react';
import './Dashboard.css';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]); // user's messages
  const [publicMessages, setPublicMessages] = useState([]); // all users' messages
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedPublicMessage, setSelectedPublicMessage] = useState(null); // NEW
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [blockchainData, setBlockchainData] = useState([]);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  const API_BASE_URL = 'http://localhost:5000/api';

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      window.location.href = '/';
      return;
    }
    setUser(JSON.parse(userData));
    fetchMessages();
    fetchPublicMessages();
  }, []);

  useEffect(() => {
    if (selectedTab === 'explorer') {
      const fetchBlockchain = async () => {
        try {
          const token = localStorage.getItem('token');
          const res = await axios.get('http://localhost:5000/api/messages/blockchain/explorer', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.data.success) {
            setBlockchainData(res.data.data.blockchain);
          }
        } catch (err) {
          setBlockchainData([]);
        }
      };
      fetchBlockchain();
    }
  }, [selectedTab]);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/messages/my`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setMessages(data.data.messages);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const fetchPublicMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/messages/public`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setPublicMessages(data.data.messages);
      }
    } catch (error) {
      console.error('Error fetching public messages:', error);
    }
  };

  const handleCreateMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: newMessage })
      });
      const data = await response.json();
      if (data.success) {
        setSuccess('Message created successfully!');
        setNewMessage('');
        fetchMessages();
        fetchPublicMessages();
      } else {
        setError(data.message || 'Failed to create message');
      }
    } catch (error) {
      setError('Network error. Please try again.');
      console.error('Create message error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/messages/${messageId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setSuccess('Message deleted successfully!');
        fetchMessages();
        fetchPublicMessages();
      } else {
        setError(data.message || 'Failed to delete message');
      }
    } catch (error) {
      setError('Network error. Please try again.');
      console.error('Delete message error:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #4f8bfd 0%, #a084ee 100%)' }}>
      <header className="dashboard-header" style={{ position: 'relative' }}>
        <div className="user-info">
          <h1>Welcome, {user.name}!</h1>
          <p>{user.email}</p>
        </div>
        <div style={{ position: 'relative' }} ref={userMenuRef}>
          <button
            className="user-icon-btn"
            onClick={() => setShowUserMenu((v) => !v)}
            title="User menu"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #4f8bfd 100%)',
              border: 'none',
              borderRadius: '50%',
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 22,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(80,80,160,0.10)',
              marginLeft: 12
            }}
          >
            <span role="img" aria-label="User">👤</span>
          </button>
          {showUserMenu && (
            <div className="user-menu-dropdown" style={{
              position: 'absolute',
              top: 52,
              right: 0,
              background: '#fff',
              borderRadius: 12,
              boxShadow: '0 4px 16px rgba(80,80,160,0.13)',
              padding: '18px 28px 14px 28px',
              minWidth: 220,
              zIndex: 10
            }}>
              <div style={{ fontWeight: 700, fontSize: 17, color: '#4f8bfd', marginBottom: 2 }}>{user.name}</div>
              <div style={{ fontSize: 14, color: '#555', marginBottom: 12 }}>{user.email}</div>
              <button
                onClick={handleLogout}
                style={{
                  background: 'linear-gradient(135deg, #ff4757 0%, #ff6b81 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 18px',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(255,71,87,0.10)'
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>
      <div className="dashboard-tabs">
        <button className={selectedTab === 'dashboard' ? 'active' : ''} onClick={() => setSelectedTab('dashboard')}>Dashboard</button>
        <button className={selectedTab === 'explorer' ? 'active' : ''} onClick={() => setSelectedTab('explorer')}>Blockchain Explorer</button>
      </div>
      {selectedTab === 'dashboard' ? (
        <div className="dashboard-columns">
          {/* Left: Public Feed */}
          <div className="public-feed-section">
            <h2>Public Feed</h2>
            <div className="public-feed-list">
              {publicMessages.length === 0 ? (
                <p className="no-messages">No public messages yet.</p>
              ) : (
                publicMessages.map((msg) => (
                  <div key={msg.id} className="public-message-card" onClick={() => setSelectedPublicMessage(msg)} style={{ cursor: 'pointer' }}>
                    <div className="public-message-content">
                      <p>{msg.content}</p>
                      <small>By: {msg.user?.name || 'Unknown'} | {new Date(msg.created_at).toLocaleString()}</small>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          {/* Right: Create Message & Your Messages */}
          <div className="right-section">
            {/* Message Detail Panel */}
            {selectedPublicMessage && (
              <div className="public-message-detail-panel">
                <button className="close-detail-btn" onClick={() => setSelectedPublicMessage(null)}>×</button>
                <h3>Message Details</h3>
                <p><strong>Content:</strong> {selectedPublicMessage.content}</p>
                <p><strong>By:</strong> {selectedPublicMessage.user?.name || 'Unknown'}</p>
                <p><strong>Created:</strong> {new Date(selectedPublicMessage.created_at).toLocaleString()}</p>
                {selectedPublicMessage.blockchain_hash && (
                  <p><strong>Hash:</strong> {selectedPublicMessage.blockchain_hash}</p>
                )}
              </div>
            )}
            <div className="message-section">
              <h2>Create New Message</h2>
              {error && <div className="error-message">{error}</div>}
              {success && <div className="success-message">{success}</div>}
              <form onSubmit={handleCreateMessage} className="message-form">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Enter your message..."
                  rows="3"
                  maxLength="1000"
                />
                <button type="submit" disabled={loading || !newMessage.trim()}>
                  {loading ? 'Creating...' : 'Create Message'}
                </button>
              </form>
            </div>
            <div className="messages-section">
              <h2>Your Messages ({messages.length})</h2>
              <div className="messages-list">
                {messages.length === 0 ? (
                  <p className="no-messages">No messages yet. Create your first message!</p>
                ) : (
                  messages.map((message) => (
                    <div key={message.id} className="message-card" style={{ borderRadius: '16px', boxShadow: '0 4px 16px rgba(80, 80, 160, 0.12)' }}>
                      <div className="message-content">
                        <p>{message.content}</p>
                        <small>Created: {new Date(message.created_at).toLocaleString()}</small>
                      </div>
                      <div className="message-actions">
                        <div className="blockchain-hash">
                          <small>
                            Hash: {typeof message.blockchain_hash === 'string' ? message.blockchain_hash?.substring(0, 20) + '...' : (message.blockchain_hash?.hash || message.blockchain_hash?.value || JSON.stringify(message.blockchain_hash))}
                          </small>
                        </div>
                        <button
                          onClick={() => handleDeleteMessage(message.id)}
                          className="delete-btn"
                          title="Delete"
                          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, padding: '4px 10px', background: 'none', border: 'none', color: '#ff4757', cursor: 'pointer' }}
                        >
                          {/* Trash can icon (Unicode) */}
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="blockchain-explorer-section">
          <h2>Blockchain Explorer</h2>
          {blockchainData.length === 0 ? (
            <p>No blocks in the blockchain yet.</p>
          ) : (
            <table className="blockchain-table">
              <thead>
                <tr>
                  <th>Index</th>
                  <th>Timestamp</th>
                  <th>Message Hash</th>
                  <th>Previous Hash</th>
                </tr>
              </thead>
              <tbody>
                {blockchainData.map(block => (
                  <tr key={block.index}>
                    <td>{block.index}</td>
                    <td>{block.timestamp}</td>
                    <td style={{fontFamily: 'monospace'}}>{block.messageHash}</td>
                    <td style={{fontFamily: 'monospace'}}>{block.previousHash}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard; 