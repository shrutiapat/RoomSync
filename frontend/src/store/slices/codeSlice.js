import { createSlice } from '@reduxjs/toolkit';

const codeSlice = createSlice({
  name: 'code',
  initialState: {
    content: '',
    language: 'javascript',
    cursors: {},
    sessionId: null,
  },
  reducers: {
    setContent: (state, action) => {
      state.content = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    setCursors: (state, action) => {
      state.cursors = action.payload;
    },
    updateCursor: (state, action) => {
      const { userId, position } = action.payload;
      state.cursors[userId] = position;
    },
    setSessionId: (state, action) => {
      state.sessionId = action.payload;
    },
  },
});

export const {
  setContent,
  setLanguage,
  setCursors,
  updateCursor,
  setSessionId,
} = codeSlice.actions;

export default codeSlice.reducer;