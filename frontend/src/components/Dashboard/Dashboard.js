import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import Chat from '../Chat/Chat';
import Whiteboard from '../Whiteboard/Whiteboard';
import CodeEditor from '../CodeEditor/CodeEditor';
import { initializeSocket } from '../../services/socketService';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    // Initialize socket connection
    initializeSocket();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chat':
        return <Chat />;
      case 'whiteboard':
        return <Whiteboard />;
      case 'code':
        return <CodeEditor />;
      default:
        return <Chat />;
    }
  };

  return (
    <div className="main-layout">
      <div className="sidebar">
        <div style={{ marginBottom: '20px' }}>
          <h3>Welcome, {user?.username}!</h3>
          <button 
            onClick={handleLogout}
            style={{ 
              background: '#e74c3c', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Logout
          </button>
        </div>
        
        <div>
          <h4>Active Users</h4>
          <div style={{ marginTop: '10px' }}>
            <div style={{ 
              padding: '8px', 
              background: '#34495e', 
              borderRadius: '4px',
              marginBottom: '5px'
            }}>
              🟢 {user?.username} (You)
            </div>
          </div>
        </div>
      </div>

      <div className="content">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            💬 Chat
          </button>
          <button
            className={`tab ${activeTab === 'whiteboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('whiteboard')}
          >
            🖌️ Whiteboard
          </button>
          <button
            className={`tab ${activeTab === 'code' ? 'active' : ''}`}
            onClick={() => setActiveTab('code')}
          >
            💻 Code Editor
          </button>
        </div>

        <div className="tab-content">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;