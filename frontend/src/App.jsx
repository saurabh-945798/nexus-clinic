import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Preloader from './components/Preloader'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ServicePage from './pages/ServicePage'

const App = () => {
  const [showPreloader, setShowPreloader] = useState(true)

  return (
    <>
      {showPreloader ? <Preloader onComplete={() => setShowPreloader(false)} /> : null}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
