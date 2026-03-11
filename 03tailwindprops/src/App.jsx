import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProfileCard from './ProfileCard'
function App() {
  const [count, setCount] = useState(0)
  let profileObj={
    link:'google.com',
    counter:2
  }
  return (
    <>
      <h1 className='bg-white text-black mb-4 rounded-xl'>TailwindCSS</h1>
      <div className="flex flex-wrap gap-4">
        <ProfileCard title="Profile" obj={profileObj} />
        <ProfileCard title="LinkedIn" />
      </div>
    </>
  )
}

export default App
