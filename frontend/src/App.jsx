import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-main-bg">
        <Sidebar />
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {/* Add more routes as needed */}
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
