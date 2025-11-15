import { useState } from 'react'

import './App.css'
import WeatherApp from './Components/Weather-app.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1> Hi Hello   </h1>
      <WeatherApp />
    </>
  )
}

export default App
