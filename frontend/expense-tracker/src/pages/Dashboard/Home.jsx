import React from 'react'
import Sidebar from '../../components/Sidebar/Sidebar'

const Home = () => {
  return (
    <div className='min-h-screen'>
      <div className='flex flex-row items-center gap-10'>
        <Sidebar className='border-r border-gray-300' />
        <div className='flex-1'>
          <p>Dashboard</p>
        </div>
      </div>
    </div>
  )
}

export default Home
