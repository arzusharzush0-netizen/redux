import React, { useState } from "react";
import "./Api.css";
import {
  useGetTodosQuery,
  useAddTodoMutation,
  useDeleteTodoMutation,
} from "../../store/slice/api";

const Api = () => {
  // Получаем данные, статус загрузки и саму ошибку для дебага
  const { data, isLoading, error } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");

  // Выводим ошибку в консоль, чтобы точно видеть, что идет не так с сервером
  if (error) {
    console.error("Ошибка RTK Query:", error);
  }

  // POST
  const handleAddTodo = async () => {
    if (!title.trim() || !price.trim() || !img.trim()) return;

    // ИСПРАВЛЕНО: передаем price вместо несуществующего name
    const newTodo = {
      title,
      price: Number(price), // Превращаем в число для порядка
      img,
    };

    try {
      await addTodo(newTodo).unwrap();
      setTitle("");
      setPrice("");
      setImg("");
    } catch (err) {
      console.error("Не удалось добавить товар:", err);
    }
  };

  // DELETE
  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id).unwrap();
    } catch (err) {
      console.error("Не удалось удалить товар:", err);
    }
  };

  if (isLoading) return <h1>Loading...</h1>;

  // ИСПРАВЛЕНО: выводим более подробную ошибку на экран
  if (error) return <h1>Error: {error.status || "Server Connection Failed"}</h1>;

  return (
    <div className="app-wrapper">
      <h1 className="header-title">Product Studio</h1>

      {/* Блок ввода данных */}
      <div className="glass-form">
        <input
          className="modern-input"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="modern-input"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          className="modern-input"
          type="text"
          placeholder="Img URL"
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />
        <button className="submit-btn" onClick={handleAddTodo}>
          Create
        </button>
      </div>

      {/* Сетка карточек */}
      <div className="products-grid">
        {/* ИСПРАВЛЕНО: убрали лишний .data, заменили _id на id (если у вас json-server) */}
        {data?.map((item) => (
          <div key={item.id || item._id} className="product-node">
            <div className="img-container">
              <img src={item.img} alt={item.title} />
              <span className="price-tag">{item.price} KGS</span>
            </div>

            <div className="info-section">
              <h3 className="item-title">{item.title}</h3>
              <button
                className="remove-link"
                onClick={() => handleDeleteTodo(item.id || item._id)}
              >
                Remove Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Api;



// // ==========================
// // App.jsx
// // ==========================

// import React, { useState } from "react";
// import "./Api.css";
// import {
//   useGetTodosQuery,
//   useAddTodoMutation,
//   useDeleteTodoMutation,
// } from "../../store/slice/api";

// const Api = () => {
//   const { data, isLoading, error } = useGetTodosQuery();

//   const [addTodo] = useAddTodoMutation();

//   const [deleteTodo] = useDeleteTodoMutation();

//   const [title, setTitle] = useState("");
//   const [price, setPrice] = useState("");
//   const [img, setImg] = useState("");

//   // POST
//   const handleAddTodo = async () => {
//     if (!title.trim() || !price.trim() || !img.trim()) return;

//     const newTodo = {
//       title,
//     //   name,
//     price,
//       img,
//     };

//     await addTodo(newTodo);

//     setTitle("");
//     setPrice("");
//     setImg("");
//   };

//   // DELETE
//   const handleDeleteTodo = async (id) => {
//     await deleteTodo(id);
//   };

//   if (isLoading) return <h1>Loading...</h1>;

//   if (error) return <h1>Error...</h1>;

//   return (
//     <div className="app-wrapper">
//       <h1 className="header-title">Product Studio</h1>

//       {/* Блок ввода данных */}
//       <div className="glass-form">
//         <input
//           className="modern-input"
//           type="text"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <input
//           className="modern-input"
//           type="number"
//           placeholder="Price"
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//         />
//         <input
//           className="modern-input"
//           type="text"
//           placeholder="Img URL"
//           value={img}
//           onChange={(e) => setImg(e.target.value)}
//         />
//         <button className="submit-btn" onClick={handleAddTodo}>
//           Create
//         </button>
//       </div>

//       {/* Сетка карточек */}
//       <div className="products-grid">
//         {data?.map((item) => (
//           <div key={item._id} className="product-node">
//             <div className="img-container">
//               <img src={item.img} alt={item.title} />
//               <span className="price-tag">{item.price} KGS</span>
//             </div>

//             <div className="info-section">
//               <h3 className="item-title">{item.title}</h3>
//               <button
//                 className="remove-link"
//                 onClick={() => handleDeleteTodo(item._id)}
//               >
//                 Remove Product
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Api;