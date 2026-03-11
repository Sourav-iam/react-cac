import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")
  function updateBgColor(value){
    setColor(value)
  }
  return (

          
      <div className='w-screen h-screen duration-200'
      style={{backgroundColor:color}}>
        <button onClick={()=>updateBgColor('red')} className='bg-red-500 text-red-600'>Red</button>
        <button onClick={()=>updateBgColor('blue')} className='text-blue-500'>Blue</button>
        <button onClick={()=>updateBgColor('green')} className='text-green-500'>Green</button>
      </div>
  
  )
}

export default App
