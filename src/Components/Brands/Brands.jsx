import React from 'react'
import B1 from '../../assets/brand/1.png'
import B2 from '../../assets/brand/2.png'
import B3 from '../../assets/brand/3.png'
import B4 from '../../assets/brand/4.png'
import B5 from '../../assets/brand/5.png'
const Brands = () => {
  return (
    <>
    <div className="container mx-auto py-12" >
        {/* ALL IMAGES */}
        <div className="flex flex-wrap justify-around lg:justify-between gap-4 ">
    <img src={B1} alt="brand" className="w-[110px]"/>
    <img src={B2} alt="brand" className="w-[110px]"/>
    <img src={B3} alt="brand" className="w-[110px]"/>
    <img src={B4} alt="brand" className="w-[110px]"/>
    <img src={B5} alt="brand" className="w-[110px]"/>
        </div>
    </div>
    </>
  )
}

export default Brands
