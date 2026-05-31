import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="pt-24 text-white">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App