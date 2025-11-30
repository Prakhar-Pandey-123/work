import { assets } from "../assets/assets"

const Contact = () => {
  return (
    <div className="px-4">
      <div className="text-center text-3xl md:text-4xl pt-14 text-gray-800 mb-4">
        <p className="font-bold">
          CONTACT <span className="text-primary">US</span>
        </p>
      </div>
      <div className="my-12 flex flex-col justify-center md:flex-row gap-12 mb-28 text-base items-center">
        <img
          className="w-full md:max-w-[420px] rounded-2xl shadow-xl"
          src={assets.contact_image || "/placeholder.svg"}
          alt=""
        ></img>
        <div className="flex flex-col justify-center items-start gap-8 bg-gradient-to-br from-gray-50 to-white p-10 rounded-2xl shadow-lg border border-gray-100">
          <p className="font-bold text-2xl text-gray-800">Our OFFICE</p>
          <p className="text-gray-600 leading-relaxed text-lg">
            54709 Willms Station <br /> Suite 350, Washington, USA
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Tel: (415) 555 0132 <br /> Email: sadikahmetaydin@gmail.com
          </p>
          <p className="font-bold text-2xl text-gray-800">Careers at PRESCRIPTO</p>
          <p className="text-gray-600 leading-relaxed text-lg">Learn more about our teams and job openings.</p>
          <button className="border-2 border-gray-800 px-10 py-4 text-base font-semibold rounded-full hover:bg-gray-800 hover:text-white transition-all duration-500 shadow-md hover:shadow-xl hover:scale-105">
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  )
}
export default Contact

// import React from "react"
// import { assets } from "../assets/assets"

// const Contact=()=>{
// return(
//     <div>
//         <div className="text-center text-2xl pt-10 text-gray-500">
//         <p>CONTACT <span className="text-gray-700 font-semibold ">US</span></p>
//         </div>
//         <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-10 mb-28 text-sm">
//             <img className="w-full md:max-w-[360px]" src={assets.contact_image}alt=""></img>
//             <div className="flex flex-col justify-center items-start gap-6">
//             <p className='font-semibold text-lg text-gray-600'>Our OFFICE</p>
//           <p className='text-gray-500'>54709 Willms Station <br /> Suite 350, Washington, USA</p>
//           <p className='text-gray-500'>Tel: (415) 555 0132 <br /> Email: sadikahmetaydin@gmail.com</p>
//           <p className='font-semibold text-lg text-gray-600'>Careers at PRESCRIPTO</p>
//           <p className='text-gray-500'>Learn more about our teams and job openings.</p>
//           <button className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 ">Explore Jobs</button>
//             </div>
//         </div>
//     </div>
// )
// }
// export default Contact