import logo from './logo.svg';
import './App.css';
import { increment, decrement } from './features/counter/counterSlice';
import { useDispatch , useSelector} from 'react-redux';

function App() {
  const count = useSelector((state)=> state.counter.value);
  const dispatch = useDispatch()
  return (
 <div style={{textAlign: " center", narginTop: "50px"}}>
<h1>{count}</h1>

<button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement
      </button>
 </div>
  );
}

export default App;
