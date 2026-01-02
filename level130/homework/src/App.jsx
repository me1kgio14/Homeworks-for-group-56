import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import NavBar from './components/NavBar'
import MainBar from './components/MainBar'
import InfoBar from './components/InfoBar'


function App() {
  return (
    <div>
      <NavBar />
      <MainBar />
      <InfoBar />
    </div>
  )
}

export default App
