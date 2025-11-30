"use client"
import { specialityData } from "../assets/assets"
import { Link } from "react-router-dom"

const SpecialityMenu = () => {
  return (
    <div
      className="flex flex-col items-center gap-6 py-20 text-gray-800 bg-gradient-to-b from-white to-gray-50"
      id="speciality"
    >
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Find By Speciality</h1>
      <p className="sm:w-1/2 text-center text-base text-gray-600 leading-relaxed">
        Simply browse through our extensive list of trusted doctors,
        <br /> schedule your appointment hassle-free
      </p>
      <div className="flex sm:justify-center gap-6 pt-8 w-full overflow-scroll px-4">
        {specialityData.map((item, index) => (
          <Link
            onClick={() => scrollTo(0, 0)}
            key={index}
            className="flex flex-col items-center text-sm cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500 group"
            to={`/doctors/${item.speciality} `}
          >
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl mb-3 group-hover:shadow-xl transition-all duration-500 border border-gray-100">
              <img src={item.image || "/placeholder.svg"} className="w-20 sm:w-28" alt=""></img>
            </div>
            <p className="font-medium text-gray-700 group-hover:text-primary transition-colors">{item.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
export default SpecialityMenu

// import React from "react"
// import { specialityData } from "../assets/assets"
// import {Link} from "react-router-dom"
// // export const specialityData = [
//     // {
//     //     speciality: 'General physician',
//     //     image: General_physician
//     // },
// // import General_physician from './General_physician.svg'
// const SpecialityMenu=()=>{
// return(
//     <div className="flex flex-col items-center gap-4 py-16 text-gray-800" id="speciality">
//         <h1 className="text-3xl font-medium">
//             Find By Speciality
//         </h1>
//         <p className="sm:w-1/3 text-center text-sm">Simply browse through our extensive list of trusted doctors,<br /> schedule your appointment hassle-free</p>
//         <div className="flex sm:justify-center gap-4 pt-5 w-full overflow-scroll">
//             {
//                 specialityData.map((item,index)=>(
//                 <Link onClick={()=>scrollTo(0,0)} key={index} className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500' to={`/doctors/${item.speciality} `}>
//                 <img src={item.image} className="w-16 sm:w-24 mb-2" alt=""></img>
//                 <p>{item.speciality}</p>
//                     </Link>
//                 ))
//             }
//         </div>
//     </div>
// )
// }
// export default SpecialityMenu