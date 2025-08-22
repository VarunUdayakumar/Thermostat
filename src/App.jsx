import { useState } from 'react'
import Header from "./components/Header"
import Display from './components/Display'
import IncreaseButton from './components/IncreaseButton'
import DecreaseButton from './components/DecreaseButton'
import Units from './components/Units'
import './App.css'

function App() {

  const [celsius,setCelsius] = useState(25)
  const farenheit = ((celsius*9/5)+32)
  const [displayUnit,setDisplayUnit] = useState("C")

  const increaseTemp = () =>{
    setCelsius(c=>c+1)
  }
  const decreaseTemp = () =>{
    setCelsius(c=>c-1)
  }

  const ToggleUnit = () =>{
    setDisplayUnit(prev => prev==="C" ? "F":"C")
  }

  return(
    <div className="container">
      <Header text="THERMOSTAT" />
      <div className="screen"> 
        <Display displayUnit={displayUnit} celsius={celsius} farenheit={farenheit} />
      </div>

      <div className="controls">
        <IncreaseButton onClick={increaseTemp} />
        <DecreaseButton onClick={decreaseTemp} />
      </div>

      <div className="unitButton">
        <Units onClick={ToggleUnit} displayUnit={displayUnit} />
      </div>
    </div>
  )
}

export default App
