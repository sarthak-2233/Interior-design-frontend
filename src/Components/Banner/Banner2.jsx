import React from 'react'
import B2 from '../../assets/banner2.png'
const Number=[
    {
        id:1,
        number:15,
        text:"Years Of Experience"
    },
    {
        id:2,
        number:350,
        text:"Happy Clients"
    },
    {
        id:3,
        number:34,
        text:"Award Gained"
    },
]
const Banner2 = () => {
  return (  
        <>
        <div className="container mx-auto py-12">
            {/* TEXT+IMG */}
            <div className="grid grid-cols-1 md:grid-cols-2  gap-3 md:min-h[600px]">
                {/* text */}
         <div className="flex flex-col justify-center gap-6 
                md:pr-10 lg:pr-12 text-center md:text-left 
                pt-20 md:pt-0 px-10 max-w-[550px]">

  {/* Heading */}
  <h1 className="text-4xl font-extrabold text-black leading-snug">
    Simple way to make stylish living room
  </h1>

  {/* Paragraph */}
  <p className="text-sm text-gray-700 leading-relaxed">
    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit earum 
    accusantium tempore nam adipisicing elit. Suscipit earum accusantium 
    tempore nam aliquid
  </p>

  {/* Stats Section */}
  <div className="flex justify-center md:justify-start gap-12 py-6">
    {Number.map((value) => (
      <div key={value.id} className="flex flex-col items-center md:items-start">
        <h1 className="text-3xl font-extrabold text-black">{value.number}</h1>
        <p className="text-sm text-gray-600 leading-tight">{value.text}</p>
      </div>
    ))}
  </div>

  {/* Button */}
  <div className="mt-2">
    <button className="bg-black text-white font-semibold px-6 py-3 shadow-[4px_4px_0px_#cfcfcf] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#cfcfcf] transition-all">
      Contact Us
    </button>
  </div>
</div>
                {/* IMG */}
                <div className="flex flex-col items-center justify-center">
                            <img src={B2} alt="banner" className=" w-[80%]  md:w-[600px]
                                object-cover md:scale-125 md:mt-2 " />
                        </div>
            </div>
        </div>
        </>
  )
}

export default Banner2
