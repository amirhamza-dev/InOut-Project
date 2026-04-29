import React, { useState } from 'react'
import Sidebar from '../Component/Sidebar'
import Dashboard from './Dashboard'
import CreateAccount from '../Component/CreateAccount'

const Home = () => {

  return (
    <div className={`container grid grid-cols-12 transition-all duration-500 ${isModalOpen ? 'blur-[8px] opacity-50 pointer-events-none' : ''}`}>
      <div className='col-span-12 '>
        <Dashboard/>
      </div>
    </div>
  )
}

export default Home