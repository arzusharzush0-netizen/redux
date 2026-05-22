// import React from 'react';

import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../../store/slice/counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  return <div>
    <div>
        {count}
    </div>
    <div>
        <button onClick={() => dispatch(increment())}>
+
        </button>

          <button onClick={() => dispatch(decrement())}>
-
        </button>
    </div>
  </div>;
};

export default Counter;
