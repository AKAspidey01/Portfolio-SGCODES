import { useState } from 'react'
import { BrowserRouter as Router, Routes , Route } from 'react-router-dom'
import './App.css'
import Home from './Components/Home/Home'
import TestComp from './Components/Home/TestComp'

function App() {

  return (
    <Router>
      <Routes>
        <Route Component={Home} path='/'/>
        <Route Component={TestComp} path='/test'/>
      </Routes>
    </Router>
  )
}

export default App
