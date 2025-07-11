import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const PublicFeed = () => {
  const [publicMessages, setPublicMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  useEffect(() => {
    const fetchPublicMessages = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_BASE_URL}/messages/public`);
        const data = await response.json();
        if (data.success) {
          setPublicMessages(data.data.messages);
        } else {
          setError(data.message || 'Failed to fetch public messages');
        }
      } catch (err) {
        setError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchPublicMessages();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e5e7eb 0%, #c9d6ff 100%)', padding: 0, margin: 0 }}>
      <div style={{ width: '100vw', maxWidth: '100vw', margin: 0, padding: 0 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#4a5cff', margin: '12px 0 8px 16px' }}>🌐 Public Feed</h1>
        <p style={{ color: '#444', margin: '0 0 10px 16px', fontSize: 18 }}>
          See what everyone is saying in the public feed. {!isLoggedIn && 'To post, please log in.'}
        </p>
        {loading ? (
          <div style={{ fontSize: 18, marginLeft: 16 }}>Loading public messages...</div>
        ) : error ? (
          <div style={{ color: 'red', fontSize: 16, marginLeft: 16 }}>{error}</div>
        ) : publicMessages.length === 0 ? (
          <div style={{ fontSize: 16, marginLeft: 16 }}>No public messages yet.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {publicMessages.map((msg) => (
              <div key={msg.id} style={{ background: '#fff', borderRadius: 6, boxShadow: '0 1px 2px rgba(100,100,200,0.06)', padding: '4px 8px', width: '100%' }}>
                <p style={{ margin: 0, color: '#222', fontSize: 20, fontWeight: 600 }}>{msg.content}</p>
                <small style={{ color: '#666', fontSize: 16 }}>By: {msg.user?.name || 'Unknown'} | {new Date(msg.created_at).toLocaleString()}</small>
                {msg.blockchain_hash && (
                  <div style={{ color: '#7b8cff', fontSize: 15, marginTop: 2 }}>Hash: {msg.blockchain_hash}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicFeed; 