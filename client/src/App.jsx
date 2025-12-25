import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(()=>{
    const data = fetch('http://localhost:4000/api/message')
    .then(res=>res.json())
    .then(data=>setMessage(data.message)) 
  },[])
  return (
    <>
     Welcome to our application !
     {message && <p>Message from server: {message}</p>}

    </>
  )
}

export default App
