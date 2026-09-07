
import { Routes, Route } from 'react-router-dom'
import VideosPage from './pages/VideosPage'
import HomePage from './pages/Home'
import './App.css'
import SerialNumberDataPage from './pages/SerialNumberDataPage'

function App() {

  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/videos' element={<VideosPage />} />
      <Route path='/serial-number-data' element={<SerialNumberDataPage />} />
    </Routes>
  )
}

export default App;
