import MinusCounter from "./MinusCounter";
import PlusCounter from "./PlusCounter";
import ResteCounter from "./ResteCounter";

const Counter = () => {
  return (
    <div className="btn-group ">
      <PlusCounter />
      <MinusCounter />
      <ResteCounter />
    </div>
  );
};

export default Counter;
