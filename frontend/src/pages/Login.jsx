"use client"
import { useState, useEffect } from "react"
import { AppContext } from "../context/AppContext"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { toast } from "react-toastify"
import { useContext } from "react"

const Login = () => {
  const { token, setToken } = useContext(AppContext)
  const backendUrl = "http://localhost:4000"
  const navigate = useNavigate()

  const [state, setState] = useState("Sign Up")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const onSubmitHandler = async (e) => {
    console.log("inside submit fn 1")
    e.preventDefault()
    try {
      console.log("inside submit fn2")
      console.log(state)
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", { name, password, email })
        console.log("after response from backend")
        if (data.success) {
          localStorage.setItem("token", data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", { email, password })
        if (data.success) {
          localStorage.setItem("token", data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      console.log("error in cathch of frontend")
      console.log(error.message)
      toast.error(error.message)
    }
  }
  useEffect(() => {
    if (token) navigate("/")
  }, [token])

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <form onSubmit={onSubmitHandler} className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
              {state === "Sign Up" ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-gray-600 text-base">
              Please {state === "Sign Up" ? "sign up" : "log in"} to book appointment
            </p>
          </div>

          <div className="space-y-5">
            {state === "Sign Up" && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none"
                  type="text"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  required
                  placeholder="Enter your full name"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none"
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 outline-none"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 rounded-xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300 mt-6"
            >
              {state === "Sign Up" ? "Create Account" : "Login"}
            </button>
          </div>

          <div className="mt-6 text-center">
            {state === "Sign Up" ? (
              <p className="text-gray-600">
                Already have an account?{" "}
                <span
                  onClick={() => setState("Login")}
                  className="text-indigo-600 font-semibold hover:text-purple-600 cursor-pointer transition-colors duration-300"
                >
                  Login here
                </span>
              </p>
            ) : (
              <p className="text-gray-600">
                Create a new account?{" "}
                <span
                  onClick={() => setState("Sign Up")}
                  className="text-indigo-600 font-semibold hover:text-purple-600 cursor-pointer transition-colors duration-300"
                >
                  Click here
                </span>
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
export default Login

// import React from "react"
// import {useState,useEffect} from "react"
// import { AppContext } from "../context/AppContext"
// import { useNavigate } from "react-router-dom"
// import axios from "axios"
// import { toast } from "react-toastify"
// import { useContext } from "react"

// const Login=()=>{

//     const {token,setToken}=useContext(AppContext);
//     const backendUrl="http://localhost:4000";
//     const navigate=useNavigate()

//     const [state,setState]=useState('Sign Up')
//     const [name,setName] =useState("")
//     const [email,setEmail]=useState("")
//     const [password,setPassword]=useState("")

//     const onSubmitHandler=async(e)=>{
//         console.log("inside submit fn 1")
//         e.preventDefault()
//         try{
//             console.log("inside submit fn2")
//             console.log(state);
//             if(state==="Sign Up"){
//             const {data}=await axios.post(backendUrl+'/api/user/register',{name,password,email});
//             console.log("after response from backend");
//         if(data.success){
//             localStorage.setItem("token",data.token);
//             setToken(data.token);
//         }
//         else{
//             toast.error(data.message);
//         }
//         }
//         else{
//             const {data}=await axios.post(backendUrl+'/api/user/login',{email,password})
//             if(data.success){
//                 localStorage.setItem('token',data.token);
//                 setToken(data.token);
//             }
//             else{
//                 toast.error(data.message);
//             }
//         }

//         }
//         catch(error){
//             console.log("error in cathch of frontend")
//             console.log(error.message)
//             toast.error(error.message);
//         }   
//     }
//     useEffect(()=>{
//         if(token) navigate('/')
//     },[token])

// return(
//     <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
//         <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
//             <p className="text-2xl font-bold">
//             {state==="Sign Up"?"Create Account":"Login"}
//             </p>
//             <p>Please {state==='Sign Up'?'Sign Up':'Log In'} to book appointment</p>
//             {
//                 state==='Sign Up' &&(
//                     <div className="w-full">
//                         <p>Full Name</p>
//                     <input className="border border-zinc-300 rounded w-full p-2 mt-1" type="text" onChange={(e)=>setName(e.target.value)} value={name} required></input>
//                     </div>
//                 )
//             }
//             <div className="w-full">
//             <p>Email</p>
//             <input className="border border-zinc-300 rounded w-full p-2 mt-1" type="email" onChange={(e)=>setEmail(e.target.value)} value={email} required></input>
//             </div>

//             <div className="w-full">
//                 <p>Password</p>
//                 <input className="border border-zinc-300 rounded w-full p-2 mt-1" type="password" onChange={(e)=>setPassword(e.target.value)} value={password} required></input>
//             </div>

//             <button type="submit" className="bg-primary text-white w-full py-2 rounded-md text-base">{state==='Sign Up'?"Create Account":"Login"}</button>

//             {
//                 state==="Sign Up"
//                 ?
//                 <p>Already have an account ? <span onClick={()=>setState('Login')} className="text-primary underline cursor-pointer">Login here</span></p>
//                 :
//                 <p>Create a new account ? <span onClick={()=>setState('Sign Up')} className="text-primary underline cursor-pointer">Click here</span></p>
//             }
//         </div>
//     </form>
// )
// }
// export default Login