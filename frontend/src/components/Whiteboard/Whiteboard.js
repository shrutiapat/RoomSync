import React, { useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import { useSelector } from 'react-redux';
import { getSocket } from '../../services/socketService';

const Whiteboard = () => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    // Initialize Fabric.js canvas
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: 'white',
    });

    fabricCanvasRef.current = canvas;

    // Socket setup
    const socket = getSocket();
    if (socket && user) {
      socket.emit('joinWhiteboard', { sessionId: 'default-whiteboard' });

      socket.on('whiteboardState', (state) => {
        if (state && Object.keys(state).length > 0) {
          canvas.loadFromJSON(state, canvas.renderAll.bind(canvas));
        }
      });

      socket.on('whiteboardUpdate', (update) => {
        canvas.loadFromJSON(update, canvas.renderAll.bind(canvas));
      });

      // Send updates when canvas changes
      canvas.on('path:created', () => {
        const canvasData = canvas.toJSON();
        socket.emit('whiteboardUpdate', {
          sessionId: 'default-whiteboard',
          content: canvasData,
        });
      });
    }

    return () => {
      canvas.dispose();
      if (socket) {
        socket.off('whiteboardState');
        socket.off('whiteboardUpdate');
      }
    };
  }, [user]);

  const setDrawingMode = () => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.isDrawingMode = true;
      fabricCanvasRef.current.freeDrawingBrush.width = 2;
      fabricCanvasRef.current.freeDrawingBrush.color = '#000000';
    }
  };

  const setSelectMode = () => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.isDrawingMode = false;
    }
  };

  const clearCanvas = () => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.clear();
      fabricCanvasRef.current.backgroundColor = 'white';
      fabricCanvasRef.current.renderAll();

      const socket = getSocket();
      if (socket) {
        socket.emit('whiteboardUpdate', {
          sessionId: 'default-whiteboard',
          content: {},
        });
      }
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: '10px',
        background: 'white',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        gap: '10px'
      }}>
        <button
          onClick={setDrawingMode}
          style={{
            padding: '8px 16px',
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          ✏️ Draw
        </button>
        <button
          onClick={setSelectMode}
          style={{
            padding: '8px 16px',
            background: '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          👆 Select
        </button>
        <button
          onClick={clearCanvas}
          style={{
            padding: '8px 16px',
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          🗑️ Clear
        </button>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '8px',
        padding: '20px',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <canvas
          ref={canvasRef}
          style={{
            border: '1px solid #ddd',
            borderRadius: '4px',
          }}
        />
      </div>
    </div>
  );
};

export default Whiteboard;