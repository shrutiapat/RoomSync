import React, { useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { useSelector, useDispatch } from 'react-redux';
import { setContent, setLanguage } from '../../store/slices/codeSlice';
import { getSocket } from '../../services/socketService';

const CodeEditor = () => {
  const editorRef = useRef(null);
  const { content, language } = useSelector((state) => state.code);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const socket = getSocket();
    if (socket && user) {
      socket.emit('joinCodeSession', { sessionId: 'default-code-session' });

      socket.on('codeSessionState', (session) => {
        if (session) {
          dispatch(setContent(session.content));
          dispatch(setLanguage(session.language));
        }
      });

      socket.on('codeChange', (data) => {
        if (data.userId !== user.id) {
          dispatch(setContent(data.content));
        }
      });

      return () => {
        socket.off('codeSessionState');
        socket.off('codeChange');
      };
    }
  }, [user, dispatch]);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
  };

  const handleEditorChange = (value) => {
    dispatch(setContent(value));
    
    const socket = getSocket();
    if (socket && user) {
      socket.emit('codeChange', {
        sessionId: 'default-code-session',
        content: value,
        userId: user.id,
        language: language,
      });
    }
  };

  const handleLanguageChange = (newLanguage) => {
    dispatch(setLanguage(newLanguage));
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ 
        padding: '10px', 
        background: 'white', 
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        gap: '10px',
        alignItems: 'center'
      }}>
        <label>Language:</label>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          style={{
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
          }}
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="typescript">TypeScript</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
        </select>
      </div>

      <div style={{ 
        flex: 1, 
        background: 'white', 
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <Editor
          height="100%"
          language={language}
          value={content}
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: 'on',
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;