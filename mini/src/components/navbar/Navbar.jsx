import React, { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='bg-white shadow-md fixed w-full top-0 left-0 z-50'>
      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
        {/* logo */}
        <h1 className='text-2xl font-bold text-blue-600'>My Webiste</h1>

        {/* desktop-menu */}
        <ul className='hidden md:flex space-x-8 font-medium text-gray-700'>
          <li className='hover:text-blue-600 cursor-pointer'>Home</li>
          <li className='hover:text-blue-600 cursor-pointer'>About</li>
          <li className='hover:text-blue-600 cursor-pointer'>Course</li>
          <li className='hover:text-blue-600 cursor-pointer'>Gallery</li>
          <li className='hover:text-blue-600 cursor-pointer'>Contact</li>
        </ul>

        {/* mobile-menu-button */}
        <button onClick={()=> setIsOpen(!isOpen)} className='md:hidden'>
          {
            isOpen ? (
              <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            )
          }
        </button>
      </div>

      {/* mobile-menu */}
      {
        isOpen && (
          <ul className='md:hidden bg-white shadow-md px-6 py-4 space-y-4 font-medium text-gray-700'>
          <li className='hover:text-blue-600 cursor-pointer'>Home</li>
          <li className='hover:text-blue-600 cursor-pointer'>About</li>
          <li className='hover:text-blue-600 cursor-pointer'>Course</li>
          <li className='hover:text-blue-600 cursor-pointer'>Gallery</li>
          <li className='hover:text-blue-600 cursor-pointer'>Contact</li>
        </ul>
        )
      }
    </nav>
  )
}

export default Navbar