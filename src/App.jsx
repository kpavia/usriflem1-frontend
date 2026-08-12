
import { Routes, Route } from 'react-router-dom'
import VideosPage from './pages/VideosPage'
import HomePage from './pages/Home'
import './App.css'

function App() {

  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/videos' element={<VideosPage />} />
    </Routes>
  )
}

export default App
