import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import TapToCall from './components/TapToCall'
import Home from './pages/Home'
import ServiceDetail from './pages/ServiceDetail'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
      </Routes>
      <TapToCall />
    </>
  )
}
