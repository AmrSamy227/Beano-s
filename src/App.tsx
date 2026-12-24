import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer, Navbar } from './components/Layout'
import { ScrollProgress } from './components/Motion'
import { ContactPage } from './pages/Contact'
import { Home } from './pages/Home'
import { LocationsPage } from './pages/Locations'
import { MenuPage } from './pages/Menu'
import { NotFound } from './pages/NotFound'
import { StoryPage } from './pages/Story'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <Routes location={location}>
        <Route index element={<Home />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="story" element={<StoryPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgress />
        <ScrollManager />
        <Navbar />
        <Pages />
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
