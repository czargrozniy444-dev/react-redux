import React from "react";
import { useDispatch } from "react-redux";
import { plusCounter } from "../reducers/count";

const AddCounter = () => {
  const dispatch = useDispatch()
  return (
    <div>
      <button onClick={() => dispatch(plusCounter())} className="btn btn-success">
        Plus
      </button>
    </div>
  );
};

export default AddCounter;
