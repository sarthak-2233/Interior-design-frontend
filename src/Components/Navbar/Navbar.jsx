import React from 'react'
import Logo from '../../assets/logo.png'

const NavLinks=[
    {
        id:1,
        title:"About",
        link:"/"
    },
    {   
        id:2,
        title:"Services",
        link:"/services"
    },
    {   
        id:3,
        title:"Project",
        link:"/project"
    },
    {   
        id:4,
        title:"Contact",
        link:"/contact"
    }
]

const Navbar = () => {
  return (
    <>
        <div className="container mx-auto py-6 flex items-center justify-between">
            {/* LOGO */}
            <div className='flex items-center gap-3 '>
            <img src={Logo} alt="logo" className='w-10' />
            <span className='text-2xl font-bold text-gray-800'>
                Interior
            </span>
            </div>
            {/* LINK */}
            <div className='hidden md:block'>
                {NavLinks.map((link)=>{
                    return (
                        <a href={link.link} key={link.id} className='mx-4 text-lg font-medium text-gray-700 hover:text-gray-900'>{link.title}</a>
                    )
                })}
            </div>
            {/* BUTTON */}
            <div>
                <button className='primary-btn'>
                    Try for free
                </button>
            </div>
        </div>
    </>
  )
}

export default Navbar
