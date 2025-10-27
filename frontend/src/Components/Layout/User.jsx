import React from 'react'
import Header from '../Home/Header'
import Footer from '../Home/Footer'
import { Outlet } from 'react-router-dom'

const User = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet/>
</main>
      <Footer/>
    </div>
  )
}

export default User
