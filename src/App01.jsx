import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

/*
useEffect is used when you want react to run code after the component renders
common uses:
- run something when the page/component is first loaded
- run something anytime a value changes
- fetch data from an api
- update page based on outside information
*/

function App() {
  const [message, setMessage] = useState("Waiting...");
  const [name, setName] = useState("")

  useEffect(()=>{
    setMessage("Component loaded")
  }, []) // empty array means run once when component is loaded

  useEffect(()=>{
    console.log("useEffect - name - running")
  }, [name]) // specify what variable change will trigger the useEffect.
  return(
    <div>
      <h1>useEffect Demo </h1>
      <p>{message}</p>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
      <p>{name}</p>
    </div>
  )

}

export default App
