"use client"

import { useState } from "react"
import Search from "./Search"
import { Link, useNavigate } from "react-router-dom"
import { FaRegCircleUser } from "react-icons/fa6"
import { IoCubeOutline } from "react-icons/io5"; // New icon for logo
import useMobile from "../hooks/useMobile"
import { BsCart4 } from "react-icons/bs"
import { useSelector } from "react-redux"
import { GoTriangleDown, GoTriangleUp } from "react-icons/go"
import UserMenu from "./UserMenu"
import { useGlobalContext } from "../provider/GlobalProvider"
import DisplayCartItem from "./DisplayCartItem"

const Header = () => {
  const [isMobile] = useMobile()
  

  const navigate = useNavigate()
  const user = useSelector((state) => state?.user)
  const [openUserMenu, setOpenUserMenu] = useState(false)
  const cartItem = useSelector((state) => state.cartItem.cart)
  const { totalQty } = useGlobalContext()
  const [openCartSection, setOpenCartSection] = useState(false)

  const redirectToLoginPage = () => navigate("/login")
  const redirectToRegisterPage = () => navigate("/register"); // Assuming you have a register page

  const handleCloseUserMenu = () => setOpenUserMenu(false)

  const handleMobileUser = () => {
    if (!user._id) {
      navigate("/login")
      return
    }
    navigate("/user")
  }

  return (
    <header className="sticky top-0 z-40 bg-slate-900 shadow-md border-b border-gray-700">
      <div className="container mx-auto flex items-center justify-between p-4 h-20">
        {/* Logo */}
        <Link to={"/"} className="flex items-center gap-2 group">
          <IoCubeOutline className="text-blue-500 w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
          <span className="text-white font-bold text-2xl tracking-wider">3D FLY</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-gray-300 font-medium">
          <Link to="/" className="hover:text-white transition-colors duration-200 relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/get" className="hover:text-white transition-colors duration-200 relative group">
            Products
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          {/* <Link to="/Service" className="hover:text-white transition-colors duration-200 relative group">
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </Link> */}
          <Link to="/AboutUs" className="hover:text-white transition-colors duration-200 relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/Contact" className="hover:text-white transition-colors duration-200 relative group">
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Search Bar & User Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:block">
            <Search /> {/* Assumes Search component styles itself or you can wrap it to style */}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {user?._id ? (
              <div className="relative">
                <div
                  onClick={() => setOpenUserMenu((prev) => !prev)}
                  className="flex select-none items-center gap-2 cursor-pointer px-4 py-2 rounded-lg text-gray-300 hover:bg-slate-800 transition-colors duration-200 font-medium"
                >
                  <FaRegCircleUser size={20} />
                  <span>Account</span>
                  {openUserMenu ? <GoTriangleUp size={16} /> : <GoTriangleDown size={16} />}
                </div>
                {openUserMenu && (
                  <div className="absolute right-0 top-14">
                    <div className=" rounded-lg p-2 min-w-52 shadow-xl border ">
                      <UserMenu close={handleCloseUserMenu} />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={redirectToLoginPage}
                  className="px-5 py-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300"
                >
                  Login
                </button>
                <button
                  onClick={redirectToRegisterPage}
                  className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  Register
                </button>
              </>
            )}
             {/* Cart Icon */}
            <button onClick={() => setOpenCartSection(true)} className="relative text-gray-300 hover:text-white p-2 rounded-full hover:bg-slate-800">
                <BsCart4 size={24} />
                {cartItem[0] && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {totalQty}
                    </span>
                )}
            </button>
          </div>

          {/* Mobile User Icon */}
          <button
            className="text-gray-300 lg:hidden p-2 rounded-full hover:bg-slate-800 transition-colors duration-200"
            onClick={handleMobileUser}
          >
            <FaRegCircleUser size={26} />
          </button>
        </div>
      </div>
       {/* Mobile Search Bar */}
      {isMobile && <div className="container mx-auto px-4 pb-4 lg:hidden">
        <Search />
      </div>}

      {openCartSection && <DisplayCartItem close={() => setOpenCartSection(false)} />}
    </header>
  )
}

export default Header