import React from 'react'
import B1 from '../../assets/banner.png'
import B2 from '../../assets/banner2.png'
const Banner = () => {
  return (
    <>
    <div className="container mx-auto py-12">
        {/* IMG+ TEXT */}
        {/* BANNER 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2  gap-3 md:min-h[600px]">
        {/* IMG */}
        <div className="flex flex-col items-center justify-center">
            <img src={B1} alt="banner" className=" w-[80%]  md:w-[600px]
                object-cover md:scale-125 md:mt-2 " />
        </div>
        {/* Text Part */}
        <div className="flex flex-col justify-center gap-5 
                    md:pr-10 lg:pr-12 text-center md:text-left pt-20
                    md:pt-0 px-10  max-w-[550px] ">
          <h1 className="text-4xl font-bold">We Believe that a team makes any project better</h1> 
          <p className="text-sm text-gray-700">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit earum accusantium tempore nam aliquid</p>
          <div className="space-x-4">
          <button className="primary-btn  ">Discover Now</button>
            
            </div> 
        </div>
        </div>
        
        
    </div>
    </>
  )
}

export default Banner
