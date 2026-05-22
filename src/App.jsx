// import React from 'react';

import Api from "./components/api/Api";
import Counter from "./components/counter/Counter";
import TodoApp from "./components/todoApp/TodoApp";

const App = () => {
  return (
    <div>
      <Counter />
      <TodoApp/>
<Api/>
    </div>
  );
};

export default App;
