import React from 'react';
import { useNavigate } from 'react-router-dom';

const NAVBAR_HEIGHT = 68;

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #c9d6ff 0%, #e5e7eb 100%)', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' }}>
      <nav style={{
        width: '100%',
        height: NAVBAR_HEIGHT,
        background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
        padding: '0 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(100,100,200,0.08)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 26, color: '#fff', letterSpacing: 1 }}>🗨️ TinyTalks</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => navigate('/login')} style={{ padding: '8px 22px', borderRadius: 18, border: 'none', background: '#4a5cff', color: '#fff', fontWeight: 600, fontSize: 15, marginRight: 8, cursor: 'pointer' }}>Sign In</button>
          <button onClick={() => navigate('/login')} style={{ padding: '8px 22px', borderRadius: 18, border: '2px solid #4a5cff', background: '#fff', color: '#4a5cff', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>Sign Up</button>
        </div>
      </nav>
      <div style={{
        flex: 1,
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        boxSizing: 'border-box',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: 1050, padding: '0 24px' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 38, fontWeight: 700, marginBottom: 14 }}>
              <span style={{ color: '#7b8cff', background: '#e5e7fa', borderRadius: 7, padding: '0 8px' }}>Connect</span>
              <span style={{ color: '#222', margin: '0 10px' }}>&amp;</span>
              <span style={{ color: '#7b8cff', background: '#e5e7fa', borderRadius: 7, padding: '0 8px' }}>Secure</span>
              <span style={{ color: '#222', marginLeft: 10 }}>Your Words</span>
            </h1>
            <p style={{ fontSize: 17, color: '#444', marginBottom: 26 }}>
              Welcome to TinyTalks, where every message is hashed and chained for privacy and trust. Experience messaging with a blockchain twist!
            </p>
            <div style={{ display: 'flex', gap: 14, marginBottom: 26 }}>
              <button onClick={() => navigate('/login')} style={{ padding: '12px 30px', borderRadius: 20, border: 'none', background: '#4a5cff', color: '#fff', fontWeight: 700, fontSize: 18, marginRight: 8, cursor: 'pointer' }}>Get Started</button>
              <button onClick={() => navigate('/feed')} style={{ padding: '12px 30px', borderRadius: 20, border: '2px solid #4a5cff', background: '#fff', color: '#4a5cff', fontWeight: 700, fontSize: 18, cursor: 'pointer' }}>View Feed</button>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: '#fff', borderRadius: 28, boxShadow: '0 8px 32px rgba(100,100,200,0.08)', padding: 38, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="100" height="100" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="40" width="80" height="40" rx="16" fill="#7b8cff"/>
                <rect x="32" y="52" width="56" height="16" rx="8" fill="#fff"/>
                <circle cx="40" cy="60" r="4" fill="#7b8cff"/>
                <circle cx="60" cy="60" r="4" fill="#7b8cff"/>
                <circle cx="80" cy="60" r="4" fill="#7b8cff"/>
                <rect x="56" y="32" width="8" height="8" rx="2" fill="#7b8cff"/>
              </svg>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, margin: '44px auto 0 auto', maxWidth: 1050, flexWrap: 'wrap' }}>
          <div style={{ background: '#fff', borderRadius: 20, boxShadow: '0 4px 16px rgba(100,100,200,0.08)', padding: 24, minWidth: 180, maxWidth: 230, textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>💬</div>
            <h3 style={{ color: '#4a5cff', fontWeight: 700, marginBottom: 7, fontSize: 17 }}>Quick Chats</h3>
            <p style={{ color: '#444', fontSize: 14 }}>Send and receive messages instantly with the TinyTalks community.</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, boxShadow: '0 4px 16px rgba(100,100,200,0.08)', padding: 24, minWidth: 180, maxWidth: 230, textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>⛓️</div>
            <h3 style={{ color: '#7b8cff', fontWeight: 700, marginBottom: 7, fontSize: 17 }}>Blockchain Chain</h3>
            <p style={{ color: '#444', fontSize: 14 }}>Every message is hashed and linked for tamper-proof history.</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, boxShadow: '0 4px 16px rgba(100,100,200,0.08)', padding: 24, minWidth: 180, maxWidth: 230, textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>🛡️</div>
            <h3 style={{ color: '#4a5cff', fontWeight: 700, marginBottom: 7, fontSize: 17 }}>Private & Secure</h3>
            <p style={{ color: '#444', fontSize: 14 }}>All chats are protected with JWT authentication and encryption.</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, boxShadow: '0 4px 16px rgba(100,100,200,0.08)', padding: 24, minWidth: 180, maxWidth: 230, textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>🌐</div>
            <h3 style={{ color: '#4a5cff', fontWeight: 700, marginBottom: 7, fontSize: 17 }}>Global Feed</h3>
            <p style={{ color: '#444', fontSize: 14 }}>See what everyone is saying in the public feed, in real time.</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, boxShadow: '0 4px 16px rgba(100,100,200,0.08)', padding: 24, minWidth: 180, maxWidth: 230, textAlign: 'center' }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>⚡</div>
            <h3 style={{ color: '#ffb300', fontWeight: 700, marginBottom: 7, fontSize: 17 }}>Fast & Lightweight</h3>
            <p style={{ color: '#444', fontSize: 14 }}>Enjoy a snappy, modern UI built for speed and simplicity.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage; 