import { createSlice } from '@reduxjs/toolkit';
const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    questions: [],
  },
  reducers: {
    addQuestion: (state, action) => {
      state.questions.push(action.payload);
    },
  },
});

export const { addQuestion } = quizSlice.actions;
export default quizSlice.reducer;