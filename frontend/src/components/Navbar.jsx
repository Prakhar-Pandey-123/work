"use client"

import { useState } from "react"
import { useContext } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"
import { AppContext } from "../context/AppContext"

const Navbar = () => {
  const navigate = useNavigate()
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    setToken(false)
    localStorage.removeItem(token)
  }

  const [showMenu, setShowMenu] = useState(false)
  return (
    <div className="flex items-center justify-between text-sm py-5 mb-6 border-b border-gray-200 relative z-50 bg-white/80 backdrop-blur-sm">
      <img
        onClick={() => navigate("/")}
        className="w-44 cursor-pointer"
        src={assets.logo || "/placeholder.svg"}
        alt=""
      />
      <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
        <li className="py-1">
          <NavLink to="/" className="hover:text-primary transition-colors duration-200">
            HOME
          </NavLink>
        </li>
        <li className="py-1">
          <NavLink to="/doctors" className="hover:text-primary transition-colors duration-200">
            ALL DOCTORS
          </NavLink>
        </li>
        <li className="py-1">
          <NavLink to="/about" className="hover:text-primary transition-colors duration-200">
            ABOUT
          </NavLink>
        </li>
        <li className="py-1">
          <NavLink to="/contact" className="hover:text-primary transition-colors duration-200">
            CONTACT
          </NavLink>
        </li>
        <li className="py-2 px-4 text-red-600 font-semibold border-2 border-red-600 rounded-full bg-red-50 cursor-pointer hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm">
          EMERGENCY
        </li>
      </ul>

      <div className="flex items-center gap-4">
        {token ? (
          <div className="flex items-center gap-2 cursor-pointer group relative">
            <img
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
              src={assets.profile_pic || "/placeholder.svg"}
              alt=""
            />
            <img className="w-2.5" src={assets.dropdown_icon || "/placeholder.svg"} alt="" />
            <div className="absolute min-w-60 top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
              <div className="bg-white rounded-2xl flex flex-col gap-1 p-2 shadow-2xl border border-gray-100">
                <p
                  onClick={() => navigate("/my-profile")}
                  className="hover:bg-gray-50 hover:text-primary cursor-pointer px-4 py-3 rounded-xl transition-all duration-200"
                >
                  My Profile
                </p>
                <p
                  onClick={() => navigate("/my-appointments")}
                  className="hover:bg-gray-50 hover:text-primary cursor-pointer px-4 py-3 rounded-xl transition-all duration-200"
                >
                  My Appointments
                </p>
                <p
                  onClick={() => logout()}
                  className="hover:bg-red-50 hover:text-red-600 cursor-pointer px-4 py-3 rounded-xl transition-all duration-200"
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-primary text-white px-8 py-3 rounded-full font-medium hidden md:block hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Create Account
          </button>
        )}

        <img
          onClick={() => setShowMenu(true)}
          className="w-6 md:hidden"
          src={assets.menu_icon || "/placeholder.svg"}
          alt=""
        />
        {/* mobile menu */}
      </div>
    </div>
  )
}

export default Navbar

// import React, {  useState } from 'react'
// import { useContext } from 'react'
// import { NavLink, useNavigate } from 'react-router-dom'
// import { assets } from '../assets/assets'
// import { AppContext } from '../context/AppContext';

// const Navbar = () => {
//   const navigate = useNavigate();
//   const { token, setToken, userData } = useContext(AppContext)
    

//     const logout=()=>{
//       setToken(false);
// localStorage.removeItem(token);
//     }

//   const [showMenu, setShowMenu] = useState(false);
//   return (
//     <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400 relative z-50'>
//       <img onClick={() => navigate('/')} className='w-44 cursor-pointer' src={assets.logo} alt="" />
//       <ul className='hidden md:flex items-start gap-5 font-medium'>
//   <li className='py-1'>
//     <NavLink to='/'>HOME</NavLink>
//   </li>
//   <li className='py-1'>
//     <NavLink to='/doctors'>ALL DOCTORS</NavLink>
//   </li>
//   <li className='py-1'>
//     <NavLink to='/about'>ABOUT</NavLink>
//   </li>
//   <li className='py-1'>
//     <NavLink to='/contact'>CONTACT</NavLink>
//   </li>
//   <li  className='py-1 text-red-900 border border-red-900 border-3 rounded-md bg-red-200 cursor-pointer px-2'>
//     EMERGENCY
//   </li>
// </ul>

//       <div className='flex items-center gap-4'>
//         {
//           token 
//             ? <div className='flex items-center gap-2 cursor-pointer group relative'>
//               <img className='w-8 rounded-full' src={assets.profile_pic} alt="" />
//               <img className='w-2.5' src={assets.dropdown_icon} alt="" />
//               <div className='absolute min-w-60 top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
//                 <div className=' bg-stone-100 rounded flex flex-col gap-4 p-4'>
//                   <p onClick={() => navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
//                   <p onClick={() => navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
//                   <p onClick={()=>logout()
//                   } className='hover:text-black cursor-pointer'>Logout</p>
//                 </div>
//               </div>
//             </div>
//             : <button onClick={() => navigate('/login')} className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block'>Create Account</button>
//         }

//         <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />
//         {/* mobile menu */}
//       </div>
//     </div>
//   )
// }

// export default Navbar