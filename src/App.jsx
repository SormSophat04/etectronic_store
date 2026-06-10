import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Components/Footer'
import Header from './Components/Header'
import { SpeedInsights } from '@vercel/speed-insights/react'


function App() {
  return (
    <div className='font-text'>
      <header>
        <Header/>
      </header>
      <main>
        <Outlet/>
      </main>
      <footer>
         <Footer/>
      </footer>
      <SpeedInsights />
    </div>
  )
}

export default App
