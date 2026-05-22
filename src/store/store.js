import { configureStore } from "@reduxjs/toolkit";
import { counterReducer } from "./slice/counterSlice";
import { todoReducer } from "./slice/todoSlice";
// Добавьте эту строку к вашим остальным импортам сверху:
import { todoApi } from "./slice/api"; // <-- Проверьте правильность пути к файлу api.js


// export const store = configureStore({
//   reducer: {
//     counter: counterReducer,
//     todos: todoReducer,
//   },
// });

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todoReducer,
    [todoApi.reducerPath]: todoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoApi.middleware),
});
