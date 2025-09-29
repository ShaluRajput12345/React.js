import React from 'react'
import Footer from './components/Footer/Footer.jsx'
import Home from './components/Home/Home.jsx'
import {Outlet } from 'react-router-dom'
import Header from './components/header/Header.jsx'

function Layout() {
  return (
    <>
    <Header/>
    <Outlet />  
    {/* Outlet use karne se outlet ke uper niche fix rahta hai outlet jha likha hai waha change hota */}
    <Footer/>
    
    </>
  )
}

export default Layout
