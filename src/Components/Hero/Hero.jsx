import React from 'react'
import HeroIMG from '../../assets/hero.png'
const Hero = () => {
  return (
    <>
    {/* OUTER */}
    <div className="container mx-auto md:py-20 ">
        {/* Two parts */}
        <div className="grid grid-cols-1 md:grid-cols-2  gap-3 md:min-h[600px]">
            {/* TEXT */}
            <div className="
                    flex flex-col justify-center gap-5 
                    md:pr-10 lg:pr-12 text-center md:text-left pt-20
                    md:pt-0 px-10 ">
                <h1 className="text-5xl font-bold"> SKETCH LUXURY INTERIOR DESIGN</h1>
                <p className="text-sm text-gray-700">
                   Bring your dream to life with one-on-one design help & hand picked products tailored to your style, space and budget.
                </p>
                <div className="space-x-4">
                    <button className="primary-btn bg-black text-white shadow-[5px_5px_0px_0px_#676767]">
                        GET STARTED
                    </button>
                    <button className="primary-btn">
                        CONTACT US
                    </button>
                </div>
            </div>
            {/* IMAGE PART */}
            <div className="flex flex-col items-center justify-center">
                <img src={HeroIMG} alt="hero" className=" w-[80%] md:w-[300px] 
                object-cover md:scale-125 md:mt-2" />
            </div>
        </div>
    </div>
    </>
  )
}

export default Hero
