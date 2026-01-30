import React from "react";
import { useDispatch } from "react-redux";
import { minusCounter } from "../reducers/count";

const MinusCounter = () => {
  const dispatch = useDispatch()
  return (
    <div>
      {" "}
      <button onClick={() => dispatch(minusCounter())} className="btn btn-secondary">
        Minus
      </button>
    </div>
  );
};

export default MinusCounter;
