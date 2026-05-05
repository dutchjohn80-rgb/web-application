import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"

import Footer from "./Footer"
import Navbar from "./Navbar"
import ScrollTopButton from "./ScrollTopButton"

function Layout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#0b1120] dark:text-white">
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollTopButton />
    </div>
  )
}

export default Layout
