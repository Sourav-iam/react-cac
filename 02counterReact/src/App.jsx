import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function incrementCount(){
    if(count<20)
    setCount(count+1);
  }

  let decrementCount=()=>{
    if(count>0)
    setCount(count-1);
  }
  return (
    <>
      <h2>Counter app to understand useState hook</h2>
      <h2>Count value {count}</h2>
      <button onClick={incrementCount}>Increment Count +</button>
      <button onClick={decrementCount}>Decrement Count -</button>
    </>
  )
}

export default App
