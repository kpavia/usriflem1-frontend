import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/Home'
import SerialNumberDataPage from './pages/SerialNumberDataPage'
import VideosPage from './pages/VideosPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/serial-number-data' element={<SerialNumberDataPage />} />
        <Route path='/videos' element={<VideosPage />} />
      </Route>
    </Routes>
  )
}

export default App;
