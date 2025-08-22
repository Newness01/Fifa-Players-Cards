import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PlayersList from './Components/PlayersList'

function App() {


  return (
    <>
      <div className="App">
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>⚽ FIFA Player Cards ⚽</h1>
      <PlayersList />
    </div>
    </>
  )
}

export default App
