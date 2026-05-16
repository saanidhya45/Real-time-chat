import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      
      <div className='h-screen flex flex-col justify-center items-center bg-indigo-200'>
        <h1>hello world</h1>
      </div>
  )
}

export default App
