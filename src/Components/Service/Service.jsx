import React from 'react'
import {FaVectorSquare} from 'react-icons/fa';
import {FaPenToSquare} from 'react-icons/fa6';
import {BiSolidDollarCircle} from 'react-icons/bi';
const ServiceCard=[
    {
        id:1,
        title:"Luxury Facilities",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit,Lorem ipsum dolor sit amet, consectetur",
        icon:<FaVectorSquare/>,
        link:'#'
    },
    {
        id:2,
        title:"Quality Products",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit,Lorem ipsum dolor sit amet, consectetur",
        icon:<FaPenToSquare/>,
        link:'#'
    },
    {
        id:3,
        title:"Affordable Price",
        description:"Lorem ipsum dolor sit amet, consectetur Lorem ipsum dolor sit amet, consectetur adipiscing elit,",
        icon:<BiSolidDollarCircle/>,
        link:'#'
    },

]

const Service = () => {
  return (
    <>
    <div className="container mx-auto py-12 ">
        {/* TEXT Part*/}
        <div className=" space-y-3 text-center max-w-[450px] mx-auto">
            <h1 className="text-4xl text-bold font-serif ">What we provide</h1>
            <p className="mt-2 text-xs text-gray-500
             md:text-[18px] sm:text-[16px] p-2 text-center
             ">
                Bring your dream home to life with one-on-one design help & hand picked products
            </p>
        </div>
        {/* Card Part */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 p-6 cursor-pointer ">
            {
                ServiceCard.map((card)=>{
                    return(
                        // Card layout
                        <div key={card.id} className="space-y-4 border-[1px] border-black/30 p-5
                            hover:bg-black hover:text-white hover:shadow-[8px_8px_0px_0px_#6c6c6c]
                            duration-300 
                        ">
                              <span className="inline-block text-xl border-black border-[1px] rounded-full p-3">
                                {card.icon}
                                </span>  
                                <p className="text-2xl font-serif  font-bold">{card.title}</p>
                                <p className="text-gray-500 txt-xs">{card.description}</p>
                                <a href={card.link} 
                                className="border-b inline-block border-black">Learn More</a>
                        </div>
                    )
                })
            }
        </div>
    </div>
    </>
  )
}

export default Service
