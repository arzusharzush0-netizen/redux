import { useState } from "react";
import { addTodo, deleteTodo } from "../../store/slice/todoSlice";
import "./TodoApp.css";
import { useDispatch, useSelector } from "react-redux";

const TodoApp = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");

  const todos = useSelector((state) => state.todos.items || []);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (name.trim() || price.trim() || img.trim()) {
      dispatch(addTodo({ name, price, img }));
      setImg("");
      setName("");
      setPrice("");
    }
  };

  return (
    <div className="todo-wrapper">
      <div className="input-card">
        <h1>Todo App</h1>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Product name"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          type="number" // Лучше использовать number для цены
          placeholder="Price (com)"
        />
        <input
          value={img}
          onChange={(e) => setImg(e.target.value)}
          type="text"
          placeholder="Image URL"
        />
        <button className="add-btn" onClick={handleAdd}>
          Add Product
        </button>
      </div>

      <div className="todo-grid">
        {todos.map((item, idx) => (
          <div key={item.id || idx} className="todo-item">
            <img
              src={item.img || "https://via.placeholder.com/150"}
              alt={item.name}
            />
            <div className="todo-info">
              <h3>{item.name}</h3>
              <p className="price-tag">
                <b>Price:</b> {item.price} com
              </p>
              <button
                className="delete-btn"
                onClick={() => dispatch(deleteTodo(item.id))}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoApp;