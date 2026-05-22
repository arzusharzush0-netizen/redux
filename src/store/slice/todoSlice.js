import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("todos");
    if (data === null) return [];
    return JSON.parse(data);
  } catch (error) {
    return [] + error;
  }
};

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: loadFromLocalStorage(),
  },
  reducers: {
    addTodo: (state, action) => {
      const { name, price, img } = action.payload;
      state.items.push({
        name: name,
        price: price,
        img: img,
        id: Date.now(),
      });
      localStorage.setItem("todos", JSON.stringify(state.items));
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(state.items));
    },
  },
});

export const { addTodo, deleteTodo } = todoSlice.actions;
export const todoReducer = todoSlice.reducer;
