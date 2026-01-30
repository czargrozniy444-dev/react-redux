import React from "react";
import { useDispatch } from "react-redux";
import { resetCounter } from "../reducers/count";

const ResteCounter = () => {
  const dispatch = useDispatch()
  return (
    <div>
      {" "}
      <button onClick={() => dispatch(resetCounter())} className="btn btn-danger">
        Reset
      </button>
    </div>
  );
};

export default ResteCounter;
