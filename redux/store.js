import { configureStore } from '@reduxjs/toolkit';
import quizSlice from '../redux/quizSlice'

const store = configureStore({
  reducer: {
    quiz: quizSlice,
  },
});

export default store;