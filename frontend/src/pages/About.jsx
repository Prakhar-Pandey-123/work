import { assets } from "../assets/assets"

const About = () => {
  return (
    <div className="px-4">
      <div className="text-center text-3xl md:text-4xl pt-14 text-gray-800 mb-4">
        <p className="font-bold">
          ABOUT<span className="text-primary"> US</span>
        </p>
      </div>
      <div className="my-12 flex flex-col md:flex-row gap-16 items-center">
        <img
          className="w-full md:max-w-[400px] rounded-2xl shadow-xl"
          src={assets.about_image || "/placeholder.svg"}
          alt=""
        ></img>
        <div className="flex flex-col justify-center gap-8 md:w-2/4 text-base text-gray-600 leading-relaxed">
          <p className="text-lg">
            Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently.
            At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments
            and managing their health records.
          </p>
          <p className="text-lg">
            Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our
            platform, integrating the latest advancements to improve user experience and deliver superior service.
            Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you
            every step of the way.
          </p>
          <div>
            <b className="text-gray-900 text-xl block mb-3">Our Vision</b>
            <p className="text-lg">
              Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge
              the gap between patients and healthcare providers, making it easier for you to access the care you need,
              when you need it.
            </p>
          </div>
        </div>
      </div>
      <div className="text-3xl md:text-4xl my-8 text-center">
        <p className="font-bold text-gray-800">
          WHY <span className="text-primary">CHOOSE US</span>
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24 px-4">
        <div className="border-2 border-gray-200 px-10 md:px-12 py-12 sm:py-16 flex flex-col gap-5 text-base hover:bg-gradient-to-br hover:from-primary hover:to-blue-600 hover:text-white hover:border-primary transition-all duration-500 text-gray-600 cursor-pointer rounded-2xl shadow-md hover:shadow-2xl hover:scale-105">
          <b className="text-xl">Efficiency:</b>
          <p className="leading-relaxed">Streamlined appointment scheduling that fits into your busy lifestyle</p>
        </div>
        <div className="border-2 border-gray-200 px-10 md:px-12 py-12 sm:py-16 flex flex-col gap-5 text-base hover:bg-gradient-to-br hover:from-primary hover:to-blue-600 hover:text-white hover:border-primary transition-all duration-500 text-gray-600 cursor-pointer rounded-2xl shadow-md hover:shadow-2xl hover:scale-105">
          <b className="text-xl">Convenience:</b>
          <p className="leading-relaxed">Access to a network of trusted healthcare professionals in your area.</p>
        </div>
        <div className="border-2 border-gray-200 px-10 md:px-12 py-12 sm:py-16 flex flex-col gap-5 text-base hover:bg-gradient-to-br hover:from-primary hover:to-blue-600 hover:text-white hover:border-primary transition-all duration-500 text-gray-600 cursor-pointer rounded-2xl shadow-md hover:shadow-2xl hover:scale-105">
          <b className="text-xl">Personalization:</b>
          <p className="leading-relaxed">
            Tailored recommendations and reminders to help you stay on top of your health.
          </p>
        </div>
      </div>
    </div>
  )
}
export default About

// import React from "react";
// import { assets } from "../assets/assets";

// const About=()=>{
// return(
//     <div>
//         <div className="text-center text-2xl pt-10 text-gray-500">
//             <p>ABOUT<span className="text-gray-700 font-medium">US</span></p>
//         </div>
//         <div className="my-10 flex flex-col md:flex-row gap-12">
//         <img className="w-full md:max-w-[360px]" src={assets.about_image} alt=""></img>
//         <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600">
//         <p>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
//         <p>
//             Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.
//         </p>
//         <b className="text-gray-800">Our Vision</b>
//         <p>Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
//         </div>
//         </div>
//         <div className="text-xl my-4">
//         <p>WHY <span className="text-gray-700 font-semibold">CHOOSE US</span></p>
//         </div>
//         <div className="flex flex-col md:flex-row mb-20">
//             <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
//                 <b>Efficiency:</b>
//                 <p>Streamlined appointment scheduling that fits into your busy lifestyle</p>
//             </div>
//             <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray cursor-pointer">
//                 <b>Convenience:</b>
//                 <p>Access to a network of trusted healthcare professionals in your area.</p>
//             </div>
//             <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
//                 <b>Personalization:</b>
//                 <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
//             </div>
//         </div>
//     </div>
// )
// }
// export default About