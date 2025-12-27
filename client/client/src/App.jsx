import { useState , useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState();

  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
    .then((res)=>res.json())
    .then((data)=> setMessage(data.message))
    .catch((err)=>{
      console.log("Error fetching message" , err)
    })
  } , []);

  return (
    <> 
      <h1>Welcome tom koshti's galaxy</h1>
      <p>
       {message}
      </p>
    </>
  )
}

export default App
