
"use client"

import { useContext, useEffect, useState } from "react"
import { toast } from "react-toastify"
import axios from "axios"
import { AppContext } from "../context/AppContext"
import { useNavigate } from "react-router-dom"

const MyAppointments = () => {
  const navigate = useNavigate()

  const { backendUrl, token, getDoctorsData } = useContext(AppContext)

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        {
          appointmentId,
        },
        {
          headers: { token },
        },
      )

      if (data.success) {
        toast.success(data.message)
        getUseAppointments()
        getDoctorsData()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  useEffect(() => {
    if (token) {
      getUseAppointments()
    }
  }, [token])

  const [appointments, setAppointments] = useState([])

  const getUseAppointments = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/appointments",
        {},
        {
          headers: {
            token,
          },
        },
      )

      if (data.success) {
        setAppointments(data.appointments)
        console.log("these are all the appointments", data.appointments)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  useEffect(() => {
    getUseAppointments()
  }, [])

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Appointment Payment",
      description: "Appointment Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const { data } = await axios.post(backendUrl + "/api/user/verifyRazorpay", response, {
            headers: { token },
          })
          if (data.success) {
            navigate("/my-appointments")
            getUseAppointments()
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }
      },
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const appointmentRazorpay = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/payment-razorpay",
        {
          appointmentId,
        },
        {
          headers: { token },
        },
      )
      if (data.success) {
        initPay(data.order)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log("failed in frontend ")
      toast.error(error.message)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            My Appointments
          </h1>
          <p className="text-gray-600">Manage and track your medical appointments</p>
        </div>

        <div className="space-y-6">
          {appointments.map((item, index) => (
            <div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              key={index}
            >
              <div className="flex flex-col sm:flex-row gap-6 p-6">
                <div className="flex-shrink-0">
                  <div className="w-full sm:w-40 h-48 sm:h-40 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                    <img
                      className="w-full h-full object-cover"
                      src={item.docData.image || "/placeholder.svg"}
                      alt={item.name}
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900">{item.docData.name}</h3>
                  <p className="text-indigo-600 font-semibold text-lg">{item.docData.speciality}</p>

                  <div className="pt-2">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Address</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.docData.address.line1}
                      <br />
                      {item.docData.address.line2}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="font-semibold text-gray-900">{item.slotDate}</span>
                    <span className="text-gray-400">|</span>
                    <span className="font-semibold text-gray-900">{item.slotTime}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 justify-center sm:min-w-[200px]">
                  {!item.cancelled && item.payment && (
                    <div className="px-6 py-3 bg-green-100 text-green-700 font-semibold rounded-xl text-center border-2 border-green-300">
                      Payment Complete
                    </div>
                  )}

                  {!item.cancelled && !item.payment && (
                    <button
                      onClick={() => appointmentRazorpay(item._id)}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                      Pay Online
                    </button>
                  )}

                  {!item.cancelled && (
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="px-6 py-3 border-2 border-red-500 text-red-600 font-semibold rounded-xl hover:bg-red-500 hover:text-white transition-all duration-300"
                    >
                      Cancel Appointment
                    </button>
                  )}

                  {item.cancelled && (
                    <div className="px-6 py-3 bg-red-100 text-red-700 font-semibold rounded-xl text-center border-2 border-red-300">
                      Cancelled
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {appointments.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
              <p className="text-gray-500 text-lg">No appointments found</p>
              <p className="text-gray-400 text-sm mt-2">Book your first appointment to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyAppointments

// import React, { useContext,useEffect,useState } from 'react'
// import {toast} from "react-toastify"
// import axios from 'axios'
// import { AppContext } from '../context/AppContext'
// import {useNavigate} from "react-router-dom"

// const MyAppointments = () => {
//   const navigate=useNavigate();

//   const {backendUrl,token,getDoctorsData}=useContext(AppContext);

//   const cancelAppointment=async(appointmentId)=>{
//     try{
//       const {data}=await axios.post(backendUrl+'/api/user/cancel-appointment',{
//       appointmentId
//     },{
//       headers:{token}
//     })

//     if(data.success){
//       toast.success(data.message)
//       getUseAppointments()
//       getDoctorsData()
//     }else{
//       toast.error(data.message);
//     }
//     }
//     catch(error){
//       console.log(error)
//       toast.error(error.message)
//     }
//   }
//   useEffect(()=>{
//     if(token){
//       getUseAppointments()
//     }
//   },[token])

//   const [appointments,setAppointments]=useState([]);

//   const getUseAppointments=async()=>{
//     try{
//       const {data}=await axios.post(backendUrl+'/api/user/appointments',{},
//         {headers:{
//         token
//       }})

//       if(data.success){
//         setAppointments(data.appointments);
//         console.log("these are all the appointments",data.appointments);
//       }
//     }
//     catch(error){
//       console.log(error)
//       toast.error(error.message);
//     }
//   }
//   useEffect(()=>{
//     getUseAppointments()
//   },[])

//   // razorpay logic

//   const initPay=(order)=>{
//     const options={
//       key:import.meta.env.VITE_RAZORPAY_KEY_ID,
//       amount:order.amount,
//       currency:order.currency,
//       name:"Appointment Payment",
//       description:"Appointment Payment",
//       order_id:order.id,
//       receipt:order.receipt,
//       // handler fn is to verify the payment by hitting our be route , and sending the message to that be route
//       handler:async (response)=>{
//         try {

//           const {data}=await axios.post(backendUrl+'/api/user/verifyRazorpay',response,{
//             headers:{token}
//           })
//           if(data.success){
//             navigate('/my-appointments')
//             getUseAppointments();
//           }
          
//         } catch (error) {
//           console.log(error)
//           toast.error(error.message);
          
//         }
//       }
//     }
//     const rzp=new window.Razorpay(options)
//     rzp.open()
//   }
// // when we click on that "pay now" button then we call appointmentRazorpay fn, this fn hits the route of the be wheren firstly instance is created with api secret, key ,then options is created with the currency, amount, receipt(uniquely identify the payment), order is created on that instance with options then that order is send to frontend, frontend calls the initPay fn and gives it order from the be, initPay, makes the order on the frontend by inserting all the details of the order, and then calls the razorpay frontend
//   const appointmentRazorpay=async(appointmentId)=>{
//     try{
//       const {data}=await axios.post(backendUrl+'/api/user/payment-razorpay',{
//         appointmentId
//       },{
//         headers:{token}
//       })
//       if(data.success){
//         // send the order (which is main exported send thing from the backend, order is created on razorpay instance in which we have inserted options) 
//         initPay(data.order);
//       }else{
//         toast.error(data.message)
//       }

//     }
//     catch(error){
//       console.log("failed in frontend ")
//       toast.error(error.message);
//     }
//   }
  
//   return (
//     <div>
//       <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My appointments</p>
//       <div>
//         {appointments.map((item, index) => (
//           <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b' key={index}>
//             <div>
//               <img className='w-32 bg-indigo-50' src={item.docData.image} alt="" />
//             </div>

//             <div className='flex-1 text-sm text-zinc-600'>
//               <p className='text-neutral-800 font-semibold'>{item.name}</p>
//               <p>{item.docData.speciality}</p>
//               <p className='text-zinc-700 font-medium mt-1'>Address:</p>
//               <p className='text-xs'>{item.docData.address.line1}</p>
//               <p className='text-xs'>{item.docData.address.line2}</p>
//               <p className='text-sm mt-1'><span className='text-sm text-neutral-700 font-medium'>Date & Time:</span> {item.slotDate} | {item.slotTime} </p>
//             </div>

//             <div></div>

//             <div className='flex flex-col gap-2 justify-end'>
//               {
//                 !item.cancelled && item.payment&&
//                 <button className='sm:min-w-48 py-2 border rounded text-stone-500 bg-indigo-200 '>
//                   Paid
//                 </button>
//               }
//                {!item.cancelled &&
//                !item.payment && 
//                 <button onClick={()=>appointmentRazorpay(item._id)} className='text-sm text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>Pay Online</button>}
//                {
//                 !item.cancelled && 
//                 <button onClick={() => cancelAppointment(item._id)} className='text-sm text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300 px-1'>Cancel Appointment</button>
//                }
//                {
//                 item.cancelled && <button className='sm:min-w-48 py-2 border border-red-500 text-red-500 bg-red-200 rounded-md px-1'>Appointment Cancelled</button>
//                }
            
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default MyAppointments
