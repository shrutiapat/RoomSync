import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addMessage } from '../../store/slices/chatSlice';
import { getSocket } from '../../services/socketService';

const Chat = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const socket = getSocket();
    if (socket && user) {
      // Join a default room for demo
      socket.emit('joinRoom', { 
        conversationId: 'default-room', 
        userId: user.id 
      });

      socket.on('newMessage', (newMessage) => {
        setMessages(prev => [...prev, newMessage]);
      });

      return () => {
        socket.off('newMessage');
      };
    }
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && user) {
      const socket = getSocket();
      const messageData = {
        conversationId: 'default-room',
        senderId: user.id,
        content: message,
      };

      // Add message locally first
      const localMessage = {
        ...messageData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      };
      setMessages(prev => [...prev, localMessage]);

      // Send to server
      socket.emit('sendMessage', messageData);
      setMessage('');
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '20px',
        background: 'white',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#666', marginTop: '50px' }}>
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                marginBottom: '15px',
                padding: '10px',
                background: msg.senderId === user?.id ? '#3498db' : '#ecf0f1',
                color: msg.senderId === user?.id ? 'white' : 'black',
                borderRadius: '8px',
                maxWidth: '70%',
                marginLeft: msg.senderId === user?.id ? 'auto' : '0',
                marginRight: msg.senderId === user?.id ? '0' : 'auto',
              }}
            >
              <div style={{ fontSize: '14px', marginBottom: '5px' }}>
                {msg.senderId === user?.id ? 'You' : `User ${msg.senderId.slice(0, 8)}`}
              </div>
              <div>{msg.content}</div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            fontSize: '16px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 24px',
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Chat;