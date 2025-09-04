import { CounterStore, type RootState } from "../Redux/Store";
import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  increaseByAmount,
} from "../Redux/CounterSlice";

const CounterApp = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<typeof CounterStore.dispatch>();
  return (
    <div className="justify-center items-center flex mt-12">
      <div className="justify-center gap-7 items-center flex w-[300px] border-gray-300 border h-[250px] ">
        <h1 className="font-bold text-[30px] mb-30 justify-center flex items-center ">{count}</h1>
        <button
          onClick={() => dispatch(increment())}
          className="justify-center itmes-center flex w-[50px] h-[30px] bg-green-800 rounded"
        >
          +
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="justify-center itmes-center flex w-[50px] h-[30px] bg-red-700 rounded"
        >
          -
        </button>
        <button
          onClick={() => dispatch(increaseByAmount(5))}
          className="justify-center itmes-center flex w-[50px] h-[30px] bg-black rounded text-white"
        >
          +5
        </button>
      </div>
    </div>
  );
};

export default CounterApp;
