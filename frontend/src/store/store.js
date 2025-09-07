import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import chatReducer from './slices/chatSlice';
import whiteboardReducer from './slices/whiteboardSlice';
import codeReducer from './slices/codeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    whiteboard: whiteboardReducer,
    code: codeReducer,
  },
});