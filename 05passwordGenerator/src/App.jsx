import { useCallback, useEffect, useState, useRef } from 'react'
import './App.css'

function App() {
  const [passLength, setPassLength] = useState(8);
  const [hasNumber, setHasNumber] = useState(false);
  const [hasChar, setHasChar] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef= useRef(null);

  const copyToClipboard=useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,100);
    window.navigator.clipboard.writeText(password);
  },
  [password]);

  const generatePassword = useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(hasNumber) str+="0123456789";
    if(hasChar) str+="!@#$%^&*()_-{}[]+";

    for(let i=0;i<passLength;i++){
      let index=Math.floor(Math.random()*str.length +1);
      let char = str.charAt(index);
      pass+=char;
    }
    setPassword(pass);
  },[passLength,hasNumber,hasChar,setPassword])
  useEffect(()=>(generatePassword()),[passLength,hasNumber,hasChar,generatePassword]);
  return (
    <>
      <div className='w-screen max-w-md mx-auto shadow-md px-4 rounded-xl bg-gray-700 my-10 py-8'>
        <h2 className='text-white text-center'>Password Generator</h2>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input className='outline-none w-full py-1 px-3' 
          type="text" value={password} placeholder='Password' 
          readOnly ref={passwordRef}></input>
        <button onClick={copyToClipboard}>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={6}
            max={50}
            value={passLength}
            className='cursor-pointer'
            onChange={(e)=>{setPassLength(e.target.value)}}> 
            </input>
            <label>Length: {passLength}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={hasNumber} id="numberInput" 
            onChange={()=>{setHasNumber((prev)=>!prev)}}
            ></input>
            <label htmlFor='numberInput'>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={hasChar} id="charInput" 
            onChange={()=>{setHasChar((prev)=>!prev)}}
            ></input>
            <label htmlFor='charInput'>Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
