import React from 'react'
import Navbar from '../Components/commonComponent/Navbar'
import { Outlet } from 'react-router'
import Footer from '../Components/commonComponent/Footer'

const MainLayout = () => {
  return (
    <>
        <Navbar/>
        <Outlet/>
        <Footer/>
    </>
  )
}

export default MainLayout