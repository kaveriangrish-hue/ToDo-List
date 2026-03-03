import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 

import ToDo from './Component/ToDo'
import Navbar from './Component/Global/Navbar'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
      <ToDo/>
        
    </>
  )
}

export default App
