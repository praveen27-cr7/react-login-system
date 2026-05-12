import React from 'react'
import LoginPage from './LoginPage'
import DashBoard from './DashBoard' 
import {BrowserRouter, Routes, Route} from 'react-router-dom'

const App = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-[#5851DB] via-[#C13584] to-[#FCAF45] flex items-center justify-center px-4'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LoginPage />} />
          <Route path='/dashboard' element={<DashBoard />} />
        </Routes>
      </BrowserRouter>

    </div>

  )
}

export default App