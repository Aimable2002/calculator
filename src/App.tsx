import { Routes, Route } from 'react-router-dom'
import './App.css'
import Calcu from './pages/calcu'

function App() {

  return (
    <Routes>
      <Route path='/' element={<Calcu/>} />
    </Routes>
  )
}

export default App
