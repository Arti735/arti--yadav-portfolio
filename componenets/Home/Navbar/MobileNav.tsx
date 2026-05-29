import { NavLinks } from '@/componenets/constant/constant'
import Link from 'next/link'
import React from 'react'

const MobileNav = () => {
    return (
        <div>
            {/* {overlay} */}
            <div className='fixed inset-0 transition-all right-0 duration-500 z-[100002] bg-black opacity-70 w-full h-screen '>
                {/* {navlinks} */}
                <div className='text-white fixed justify-center flex flex-col h-full transform transition-all duration-500 dealy-300 w-[80% sm: w-[60%] bg-cyan-800 space-y-6 z-[100050] right-0'>
                    {NavLinks.map((link) => {
                        return (<Link
                            key={link.id}
                            href={link.url}
                        >
                            <p className='text-white w-fit text-xl ml-12 border-b-[1.5px] pb-1 border-white sm:text-[30px]'>{link.Lable}</p>
                        </Link>)
                    })}
                </div>
            </div>
        </div>
    )
}

export default MobileNav
