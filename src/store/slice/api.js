import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const todoApi = createApi({
  reducerPath: 'todoApi',
  // Укажите здесь правильный URL вашего бэкенда или mock-сервера (например, json-server)
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/' }), 
  endpoints: (builder) => ({
    
    // 1. Эндпоинт для ПОЛУЧЕНИЯ списка (GET)
    getTodos: builder.query({
      query: () => '/todos', // Ссылается на http://localhost:3000/todos
    }),

    // 2. Эндпоинт для ДОБАВЛЕНИЯ (POST)
    addTodo: builder.mutation({
      query: (newTodo) => ({
        url: '/todos',
        method: 'POST',
        body: newTodo,
      }),
    }),

    // 3. Эндпоинт для УДАЛЕНИЯ (DELETE)
    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
    }),

  }),
});

// ОБЯЗАТЕЛЬНО экспортируем все три хука, которые требует ваш Api.jsx!
export const { 
  useGetTodosQuery,      // <-- Для строки 8 в Api.jsx
  useAddTodoMutation,    // <-- Для строки 9 в Api.jsx
  useDeleteTodoMutation  // <-- Для строки 10 в Api.jsx
} = todoApi;
