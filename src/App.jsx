
import './App.css'
import Navigation from './Navigation/Navigation'
import { Routes, Route } from 'react-router-dom'
import Home from './Home/Home'
import Property from './Property/Property'

function App() {
  return (
    <div>
      <Navigation />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/property' element={<Property />} />
      </Routes>
    </div>
  )
}

export default App
