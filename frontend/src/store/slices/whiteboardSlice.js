import { createSlice } from '@reduxjs/toolkit';

const whiteboardSlice = createSlice({
  name: 'whiteboard',
  initialState: {
    canvas: null,
    isDrawing: false,
    tool: 'pen',
    color: '#000000',
    strokeWidth: 2,
  },
  reducers: {
    setCanvas: (state, action) => {
      state.canvas = action.payload;
    },
    setIsDrawing: (state, action) => {
      state.isDrawing = action.payload;
    },
    setTool: (state, action) => {
      state.tool = action.payload;
    },
    setColor: (state, action) => {
      state.color = action.payload;
    },
    setStrokeWidth: (state, action) => {
      state.strokeWidth = action.payload;
    },
  },
});

export const {
  setCanvas,
  setIsDrawing,
  setTool,
  setColor,
  setStrokeWidth,
} = whiteboardSlice.actions;

export default whiteboardSlice.reducer;