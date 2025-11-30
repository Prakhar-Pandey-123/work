"use client"
import { assets } from "../assets/assets"
import { useNavigate } from "react-router-dom"

const Banner = () => {
  const navigate = useNavigate()

  return (
    <div className="flex bg-gradient-to-br from-primary via-primary to-blue-600 rounded-3xl px-8 sm:px-12 md:px-16 lg:px-16 my-24 md:mx-10 shadow-xl shadow-blue-100">
      {/* Left Side  */}
      <div className=" flex-1 py-12 sm:py-14 md:py-20 lg:py-28 lg:pl-5">
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
          <p className="">Book Appointment </p>
          <p className="mt-4">With 100+ Trusted Doctors</p>
        </div>
        <button
          onClick={() => {
            navigate("/login")
            scrollTo(0, 0)
          }}
          className="bg-white text-base font-semibold text-gray-700 px-10 py-4 rounded-full mt-8 hover:scale-105 hover:shadow-2xl transition-all duration-300 shadow-lg"
        >
          Create account
        </button>
      </div>

      {/* Right Side  */}
      <div className="hidden md:block md:w-1/2 lg:w-[370px] relative">
        <img
          className="w-full absolute bottom-0 right-0 max-w-md"
          src={assets.appointment_img || "/placeholder.svg"}
          alt=""
        />
      </div>
    </div>
  )
}

export default Banner

// import React from 'react'
// import { assets } from '../assets/assets'
// import { useNavigate } from 'react-router-dom'

// const Banner = () => {

//   const navigate = useNavigate();

//   return (
//     <div className='flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10'>
//       {/* Left Side  */}
//       {/* flex-1 = lets say the parent has width of 100px and 3 children consumes 90px so last 10 px will be left free , but if u use flex-1 the last 10px is consumed by children as the children will grow in size */}
//       <div className=' flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'>
//         <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white'>
//           <p className=''>Book Appointment </p>
//           <p className='mt-4'>With 100+ Trusted Doctors</p>
//         </div>
//         <button onClick={() => {navigate('/login'); scrollTo(0,0)}} className='bg-white text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6 hover:scale-105 transition-all'>Create account</button>
//       </div>

//       {/* Right Side  */}
//       <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
//         <img className='w-full absolute bottom-0 right-0 max-w-md' src={assets.appointment_img} alt="" />
//       </div>
//     </div>
//   )
// }

// export default Banner