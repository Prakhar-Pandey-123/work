"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AppContext } from "../context/AppContext"

const TopDoctors = () => {
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  return (
    <div className="flex flex-col items-center gap-6 my-20 text-gray-900 md:mx-10">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">Top Doctors to Book</h1>
      <p className="sm:w-1/2 text-center text-base text-gray-600 leading-relaxed">
        Simply browse through our extensive list of trusted doctors.
      </p>

      <div className="w-full grid grid-cols-auto gap-6 pt-8 px-3 sm:px-0">
        {doctors.slice(0, 10).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`)
              scrollTo(0, 0)
            }}
            className="border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-12px] hover:shadow-2xl transition-all duration-500 bg-white shadow-md"
            key={index}
          >
            <img
              className="bg-gradient-to-br from-blue-50 to-indigo-50 w-full h-64 object-cover"
              src={item.image || "/placeholder.svg"}
              alt=""
            />
            <div className="p-5">
              <div className="flex items-center gap-2 text-sm text-center text-emerald-600 bg-emerald-50 w-fit px-3 py-1.5 rounded-full mb-3">
                <p className="w-2 h-2 bg-emerald-500 rounded-full"></p>
                <p className="font-medium">Available</p>
              </div>
              <p className="text-gray-900 text-xl font-bold mb-1">{item.name}</p>
              <p className="text-gray-500 text-sm font-medium">{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/doctors")
          scrollTo(0, 0)
        }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-700 font-semibold px-16 py-4 rounded-full mt-10 border border-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        View More
      </button>
    </div>
  )
}
export default TopDoctors

// import React, { useContext } from "react"
// import { useNavigate } from "react-router-dom"
// import {AppContext} from "../context/AppContext"


// const TopDoctors=()=>{
//     const navigate=useNavigate()
//     const {doctors}=useContext(AppContext)
    
//  return (
//     <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
//       <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
//       <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>

//       <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
//         {doctors.slice(0,10).map((item, index) => (
//           <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0,0) }} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
//             <img className='bg-blue-50' src={item.image} alt="" />
//             <div className='p-4'>
//               <div className='flex items-center gap-2 text-sm text-center text-green-500'>
//         {/* for that dot before available */}
//                 <p className='w-2 h-2 bg-green-500 rounded-full'></p>
//                 <p className=''>Available</p>
//               </div>
//               <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
//               <p className='text-gray-600 text-sm'>{item.speciality}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//       <button onClick={() => { navigate('/doctors'); scrollTo(0,0) }} className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10'>more</button>
//       {/* then added smooth  scroll in index.html*/}
//     </div>
//   )
// }
// export default TopDoctors