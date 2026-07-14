import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <div className='bg-gray-100'>
        <div className='w-[70vw] mx-auto py-10 flex flex-col'>
            <div className='flex justify-between items-start gap-4'>
                <Image src="/next.svg" alt="logo" width={100} height={50} />
                <div className='flex w-[60%] justify-between items-start text-black'>
                    <div className='flex flex-col gap-4'>
                        <h3 className='text-lg font-bold'>Company</h3>
                        <Link href='/'>Home</Link>
                        <Link href='/about'>About</Link>
                        <Link href='/services'>Services</Link>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h3 className='text-lg font-bold'>Company</h3>
                        <Link href='/'>Home</Link>
                        <Link href='/about'>About</Link>
                        <Link href='/services'>Services</Link>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h3 className='text-lg font-bold'>Company</h3>
                        <Link href='/'>Home</Link>
                        <Link href='/about'>About</Link>
                        <Link href='/services'>Services</Link>
                    </div>
                
                </div>
            </div>

            <div className='border-t border-gray-300 my-10'></div>

            <div className='flex justify-between items-center text-black'>
                <p>&copy; 2026 Company. All rights reserved.</p>
                <div className='flex gap-4'>
                    <Link href='/'>Home</Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer