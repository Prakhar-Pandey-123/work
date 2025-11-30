"use client"
import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AppContext } from "../context/AppContext"

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (speciality) setFilterDoc(doctors.filter((doc) => doc.speciality === speciality))
    else setFilterDoc(doctors)
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div className="min-h-screen py-12 px-4 sm:px-8 lg:px-16">
      <div className="mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
          Browse Our Specialists
        </h1>
        <p className="text-gray-600 text-lg">Find the perfect doctor for your healthcare needs</p>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-8 mt-8">
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Specialties</h3>
            <div className="flex flex-col gap-3">
              <button
                onClick={() =>
                  speciality === "General physician" ? navigate("/doctors") : navigate("/doctors/General physician")
                }
                className={`text-left px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${speciality === "General physician" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"}`}
              >
                General Physician
              </button>
              <button
                onClick={() =>
                  speciality === "Gynecologist" ? navigate("/doctors") : navigate("/doctors/Gynecologist")
                }
                className={`text-left px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${speciality === "Gynecologist" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"}`}
              >
                Gynecologist
              </button>
              <button
                onClick={() =>
                  speciality === "Dermatologist" ? navigate("/doctors") : navigate("/doctors/Dermatologist")
                }
                className={`text-left px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${speciality === "Dermatologist" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"}`}
              >
                Dermatologist
              </button>
              <button
                onClick={() =>
                  speciality === "Pediatricians" ? navigate("/doctors") : navigate("/doctors/Pediatricians")
                }
                className={`text-left px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${speciality === "Pediatricians" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"}`}
              >
                Pediatricians
              </button>
              <button
                onClick={() => (speciality === "Neurologist" ? navigate("/doctors") : navigate("/doctors/Neurologist"))}
                className={`text-left px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${speciality === "Neurologist" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"}`}
              >
                Neurologist
              </button>
              <button
                onClick={() =>
                  speciality === "Gastroenterologist" ? navigate("/doctors") : navigate("/doctors/Gastroenterologist")
                }
                className={`text-left px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${speciality === "Gastroenterologist" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"}`}
              >
                Gastroenterologist
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterDoc.map((item, index) => (
              <div
                onClick={() => navigate(`/appointment/${item._id}`)}
                className="bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 group"
                key={index}
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50">
                  <img
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                    <p className="text-green-600 font-semibold text-sm">Available Now</p>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-600 font-medium">{item.speciality}</p>
                </div>
              </div>
            ))}
          </div>

          {filterDoc.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No doctors found for this specialty</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default Doctors

// import React from "react"
// import { useContext,useEffect,useState } from "react"
// import {useNavigate,useParams} from "react-router-dom"
// import {AppContext} from "../context/AppContext"

// const Doctors=()=>{
//     const {speciality}=useParams()
//     // to show docs related to one field
//     const [filterDoc,setFilterDoc]=useState([])
//     // const [showFilter,setShowFilter]=useState(false)
//     const navigate=useNavigate()
//     const {doctors}=useContext(AppContext)

//     const applyFilter=()=>{
//         if(speciality)
//             setFilterDoc(doctors.filter(doc=>doc.speciality===speciality))
//         else
//             setFilterDoc(doctors)
//     }
//     // when speciality or doctors changes then call this fn
//     useEffect(()=>{
//         applyFilter()
//     },[doctors,speciality])

//     return(
//         <div>
//             <p className="text-gray-600">Browse through the doctors specialist</p>
//             <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
//             <div className={`flex flex-col gap-4 text-sm text-gray-600`}>
// {/* if u already at general phy then clicking on this moves u to the all doc, if u at all doc then clicking on this moves u to that speciality(general phy)*/}
//                 <p onClick={()=>speciality==='General physician'?navigate('/doctors'):navigate('/doctors/General physician')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==='General physician'?'bg-indigo-100 text-black':" "}`}>
//                     General physician
//                 </p>
//                 <p onClick={()=>speciality==='Gynecologist'?navigate('/doctors'):navigate('/doctors/Gynecologist')} className={`w-[98vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==='Gynecologist'?'bg-indigo-100 text-black':""}`}>
//                     Gynecologist
//                 </p>
//                  <p onClick={()=>speciality==='Dermatologist'?navigate('/doctors'):navigate('/doctors/Dermatologist')} className={`w-[98vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==='Dermatologist'?'bg-indigo-100 text-black':""}`}>
//                     Dermatologist
//                 </p>
//                  <p onClick={()=>speciality==='Pediatricians'?navigate('/doctors'):navigate('/doctors/Pediatricians')} className={`w-[98vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==='Pediatricians'?'bg-indigo-100 text-black':""}`}>
//                     Pediatricians
//                 </p>
//                  <p onClick={()=>speciality==='Neurologist'?navigate('/doctors'):navigate('/doctors/Neurologist')} className={`w-[98vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==='Neurologist'?'bg-indigo-100 text-black':""}`}>
//                     Neurologist
//                 </p>
//                  <p onClick={()=>speciality==='Gastroenterologist'?navigate('/doctors'):navigate('/doctors/Gastroenterologist')} className={`w-[98vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==='Gastroenterologist'?'bg-indigo-100 text-black':""}`}>
//                     Gastroenterologist
//                 </p>
//             </div>
//             {/* right section =grid */}
//             <div className="w-full grid grid-cols-auto gap-4 gap-y-6">
//             {
//                 filterDoc.map((item,index)=>(
//                     <div onClick={()=>navigate(`/appointment/${item._id}`)} className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500" key={index}>
//                     <img className="bg-blue" src={item.image}></img>
//                     <div className="p-4">
//                         <div className="flex items-center gap-2 text-sm text-center text-green-500">
//                         <p className="w-2 h-2 bg-green-500 rounded-full"></p>
//                         <p className="">Available</p>
//                         </div>
//                     <p className="text-gray-900">{item.name}</p>
//                     <p className="text-gray-600 text-sm">{item.speciality}</p>
//                     </div>

//                     </div>
//                 ))
//             }
//             </div>

//             <div>

//             </div>
//             </div>
//         </div>
//     )
// }
// export default Doctors