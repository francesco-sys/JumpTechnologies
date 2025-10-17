import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'
import App from '../pages/App'
import Blog from '../pages/Blog'
import Company from '../pages/Company'
import JumpDiscovery from '../pages/JumpDiscovery'
import Postyfy from '../pages/Postyfy'
import Tagyfy from '../pages/Tagyfy'
import Team from '../pages/Team'

export function AppRouter() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-black">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/company" element={<Company />} />
            <Route path="/jump-discovery" element={<JumpDiscovery />} />
            <Route path="/postyfy" element={<Postyfy />} />
            <Route path="/tagyfy" element={<Tagyfy />} />
            <Route path="/team" element={<Team />} />
            <Route path="*" element={
              <div className="container mx-auto px-4 py-24">
                <h1 className="text-4xl font-bold text-white">Page Not Found</h1>
                <p className="text-gray-400 mt-4">The page you're looking for doesn't exist.</p>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}