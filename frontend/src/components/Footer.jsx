
import { assets } from "../assets/assets"

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-16 my-12 mt-40 text-sm bg-gradient-to-b from-gray-50 to-white p-10 rounded-3xl">
        {/* left section */}
        <div>
          <img className="mb-6 w-44" src={assets.logo || "/placeholder.svg"} alt=""></img>
          <p className="w-full md:w-2/3 text-gray-600 leading-relaxed text-base">
            The sole purpose of this website is to help patients to book an appointment with a specialized doctor in
            just one click, simplifying the entire process of scheduling a doctor's appointment.
          </p>
        </div>
        {/* center section */}
        <div>
          <p className="text-xl font-bold mb-6 text-gray-800">COMPANY</p>
          <ul className="flex flex-col gap-3 text-gray-600">
            <li className="hover:text-primary cursor-pointer transition-colors duration-200">Home</li>
            <li className="hover:text-primary cursor-pointer transition-colors duration-200">About Us</li>
            <li className="hover:text-primary cursor-pointer transition-colors duration-200">Contact Us</li>
            <li className="hover:text-primary cursor-pointer transition-colors duration-200">Privacy Policy</li>
          </ul>
        </div>
        {/* right section */}
        <div>
          <p className="text-xl font-bold mb-6 text-gray-800">GET IN TOUCH</p>
          <ul className="flex flex-col gap-3 text-gray-600">
            <li className="hover:text-primary transition-colors duration-200">8707522534</li>
            <li className="hover:text-primary transition-colors duration-200">prakhar9704@gmail.com</li>
          </ul>
        </div>
      </div>
      {/* copyright section */}
      <div>
        <hr className="border-gray-200" />
        <p className="py-6 text-sm text-center text-gray-600">Copyright 2025 - All rights reserved</p>
      </div>
    </div>
  )
}
export default Footer

// import React from "react"
// import { assets } from "../assets/assets"

// const Footer=()=>{
//  return(
//     // grid-cols-[3fr_1fr_1fr]
// // Custom grid template with 3 columns.
// // The widths are proportional:. 1st column = 3fr (takes 3 parts). 2nd column = 1fr (1 part). 3rd column = 1fr (1 part)

//     <div className="md:mx-10">
//         <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
//             {/* left section */}
//             <div>
//                 <img className="mb-5 w-40" src={assets.logo} alt=""></img>
//         <p className="w-full md:w-2/3 text-gray-600 leading-6">The sole purpose of this website is to help patients to book an appointment with a specialized doctor in just one click, simplifying the entire process of scheduling a doctor’s appointment.</p>
//             </div>
//             {/* center section */}
//             <div>
//                 <p className="text-xl font-medium mb-5">COMPANY</p>
//                 <ul className="flex flex-col gap-2 text-gray-600">
//                     <li>Home</li>
//                     <li>About Us</li>
//                     <li>Contact Us</li>
//                     <li>Privacy Policy</li>
//                 </ul>
//             </div>
//             {/* right section */}
//             <div>
//                 <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
//                 <ul className="flex flex-col gap-2 text-gray-600">
//                     <li>8707522534</li>
//                     <li>prakhar9704@gmail.com</li>
//                 </ul>
//             </div>
//         </div>
//         {/* copyright section */}
//         <div>
//             <hr />
//             <p className="py-5 text-sm text-center">Copyright 2025- All rights reserved</p>
//         </div>
//     </div>
//  )   
// }
// export default Footer