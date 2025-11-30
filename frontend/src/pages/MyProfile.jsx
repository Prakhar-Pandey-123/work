"use client"

import { useState } from "react"
import { assets } from "../assets/assets"
import { AppContext } from "../context/AppContext"
import { useContext } from "react"
import { toast } from "react-toastify"
import axios from "axios"

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData()

      formData.append("name", userData.name)
      formData.append("phone", userData.phone)
      formData.append("address", JSON.stringify(userData.address))
      formData.append("gender", userData.gender)
      formData.append("dob", userData.dob)

      image && formData.append("image", image)

      const { data } = await axios.post(backendUrl + "/api/user/update-profile", formData, {
        header: {
          token: token,
        },
      })

      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  console.log(userData)

  return (
    userData && (
      <div className="min-h-screen py-12 px-4 sm:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 sm:p-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-10">
              <div>
                {isEdit ? (
                  <label htmlFor="image" className="cursor-pointer">
                    <div className="relative group">
                      <img
                        className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl object-cover border-4 border-indigo-200 shadow-xl group-hover:opacity-75 transition-opacity duration-300"
                        src={image ? URL.createObjectURL(image) : userData.image}
                        alt="Profile"
                      />
                      {!image && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <img className="w-10 h-10" src={assets.upload_icon || "/placeholder.svg"} alt="Upload" />
                        </div>
                      )}
                    </div>
                    <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                  </label>
                ) : (
                  <img
                    className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl object-cover border-4 border-indigo-200 shadow-xl"
                    src={assets.profile_pic || "/placeholder.svg"}
                    alt="Profile"
                  />
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                {isEdit ? (
                  <input
                    className="bg-gray-50 text-3xl sm:text-4xl font-bold max-w-full px-4 py-2 rounded-xl border-2 border-indigo-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none"
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                ) : (
                  <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {userData.name}
                  </h1>
                )}
              </div>
            </div>

            <hr className="border-gray-200 mb-8" />

            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-8 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></span>
                Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-y-6 gap-x-8">
                <p className="font-semibold text-gray-700">Email Address</p>
                <p className="text-indigo-600 font-medium">{userData.emailid}</p>

                <p className="font-semibold text-gray-700">Phone Number</p>
                {isEdit ? (
                  <input
                    className="bg-gray-50 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none max-w-md"
                    type="text"
                    value={userData.phone}
                    onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{userData.phone}</p>
                )}

                <p className="font-semibold text-gray-700">Address</p>
                <div>
                  {isEdit ? (
                    <div className="space-y-3">
                      <input
                        className="w-full bg-gray-50 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none"
                        onChange={(e) =>
                          setUserData((prev) => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))
                        }
                        value={userData.address.line1}
                        type="text"
                        placeholder="Address Line 1"
                      />
                      <input
                        className="w-full bg-gray-50 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none"
                        onChange={(e) =>
                          setUserData((prev) => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))
                        }
                        value={userData.address.line2}
                        type="text"
                        placeholder="Address Line 2"
                      />
                    </div>
                  ) : (
                    <p className="text-gray-600 leading-relaxed">
                      {userData.address.line1}
                      <br />
                      {userData.address.line2}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-8 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></span>
                Basic Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-y-6 gap-x-8">
                <p className="font-semibold text-gray-700">Gender</p>
                {isEdit ? (
                  <select
                    className="bg-gray-50 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none max-w-xs cursor-pointer"
                    onChange={(e) => setUserData((prev) => ({ ...prev, gender: e.target.value }))}
                    value={userData.gender}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                ) : (
                  <p className="text-gray-800 font-medium">{userData.gender}</p>
                )}

                <p className="font-semibold text-gray-700">Date of Birth</p>
                {isEdit ? (
                  <input
                    className="bg-gray-50 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none max-w-xs"
                    type="date"
                    onChange={(e) => setUserData((prev) => ({ ...prev, dob: e.target.value }))}
                    value={userData.dob}
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{userData.dob}</p>
                )}
              </div>
            </div>

            <div className="mt-10 flex justify-center sm:justify-start">
              {isEdit ? (
                <button
                  className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                  onClick={updateUserProfileData}
                >
                  Save Information
                </button>
              ) : (
                <button
                  className="px-10 py-4 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-2xl hover:bg-indigo-600 hover:text-white transition-all duration-300"
                  onClick={() => setIsEdit(true)}
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  )
}

export default MyProfile

// import React, {  useState,useEffect } from 'react'
// import { assets } from '../assets/assets'
// import { AppContext } from '../context/AppContext'
// import { useContext } from 'react'
// import {toast} from "react-toastify"
// import axios from "axios"

// const MyProfile = () => {

//   const {userData,setUserData,token,backendUrl,loadUserProfileData}=useContext(AppContext);

//   const [isEdit, setIsEdit] = useState(false)
// const [image,setImage]=useState(false);

// const updateUserProfileData=async()=>{
//   try{
//     const formData=new FormData()

//     formData.append('name',userData.name);
//     formData.append('phone',userData.phone);
//     formData.append('address',JSON.stringify(userData.address));
//     formData.append('gender',userData.gender);
//     formData.append('dob',userData.dob);

//     image && formData.append('image',image);

//     const {data}=await axios.post(backendUrl+'/api/user/update-profile',formData,{header:{
//       token:token
//     }})

//     if(data.success){
//       toast.success(data.message)
//       await loadUserProfileData();
//       setIsEdit(false);
//       setImage(false)
//     }
//     else{
//       toast.error(data.message)
//     }
//   }
//   catch(error){
//     console.log(error)
//     toast.error(error.message);
//   }
// }
// console.log(userData);

//   return userData && (
//     <div className='max-w-lg flex flex-col gap-2 text-sm'>
//       {
//         isEdit?
//         <label htmlFor='image'>
//           <div className='inline-block relative cursor-pointer'>
//             <img className='w-36 rounded opacity-75' src={image?
//               URL.createObjectURL(image):userData.image} alt=""></img>
            
//             <img className='w-10 absolute bottom-12 right-12' src={image?'':assets.upload_icon} alt=""></img>
//           </div>
//           <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' hidden></input>
//         </label>
//         :<img className='w-36 rounded' src={assets.profile_pic} alt="" />
//       }

//       {
//         isEdit
//           ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4' type="text" value={userData.name} onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} />
//           : <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
//       }

//       <hr className='bg-zinc-400 h-[1px] border-none' />

//       <div>
//         <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>

//         <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Email id:</p>
//           <p className='text-blue-500'>{userData.emailid}</p>

//           <p className='font-medium'>Phone:</p>
//           {
//             isEdit
//               ? <input className='bg-gray-100 max-w-52' type="text" value={userData.phone} onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} />
//               : <p className='text-blue-500'>{userData.phone}</p>
//           }

//           <p className='font-medium'>Address:</p>
//           <div>
//             {
//               isEdit
//                 ?
//                 <p>
//                   <input className='bg-gray-100' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={userData.address.line1} type="text" />
//                   <br />
//                   <input className='bg-gray-100' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={userData.address.line2} type="text" />
//                 </p>
//                 :
//                 <p className='text-gray-400'>
//                   {userData.address.line1}
//                   <br />
//                   {userData.address.line2}
//                 </p>
//             }
//           </div>
//         </div>
//       </div>

//       <div>
//         <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>

//         <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Gender:</p>
//           {
//             isEdit
//               ?
//               <select className='max-w-20 bg-gray-100' onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender}>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//               </select>
//               :
//               <p className='text-gray-400'>{userData.gender}</p>
//           }

//           <p className='font-medium'>Birthday:</p>
//           {
//             isEdit
//               ? <input className='max-w-28 bg-gray-100' type='date' onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} value={userData.dob} />
//               : <p className='text-gray-400'>{userData.dob}</p>
//           }
//         </div>
//       </div>

//       <div className='mt-10'>
//         {
//           isEdit
//             ? <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300' onClick={()=>{
//               setIsEdit(false)
//             }}>Save Information</button>
//             : <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300' onClick={() => setIsEdit(true)}>Edit</button>
//         }
//       </div>

//     </div>
//   )
// }

// export default MyProfile
