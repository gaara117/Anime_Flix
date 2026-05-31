import React from 'react'

const Footer = () => {
  return (
    <div className = "py-8 mt-16 text-center text-gray-200 text-sm bg-slate-950/95 border-slate-800 ">
      <div className = "max-w-4xl mx-auto text-center">
        <p className='text-yellow-500 font-semibold'>
          &copy; {new Date().getFullYear()} AnimeFlix. All rights reserved.
        </p>
        <p className='text-slate-300 font-light mb-2 '>Stream your favorite anime in a polished, dark-themed experience.</p>
      </div>
    </div>
  )
}

export default Footer