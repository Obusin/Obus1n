import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Products from './components/Products'
import About from './components/About'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial load
    setTimeout(() => setIsLoading(false), 1500)
  }, [])

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading Experience...</p>
      </div>
    )
  }

	return (
		<Router basename={import.meta.env.BASE_URL}>
      <div className="app">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
	          <Portfolio />
	          <Products />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

