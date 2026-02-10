import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className="bg-blue-900 text-white p-5">
      <h1 className="text-3xl font-bold mb-4 text-center">Header Part</h1>
      <nav>
        <ul className="flex justify-center gap-8">
          <li className="cursor-pointer hover:text-yellow-300"><Link to={'/'}>Home</Link></li>
          <li className="cursor-pointer hover:text-yellow-300"><Link to={'/about'}>About</Link></li>
          <li className="cursor-pointer hover:text-yellow-300"><Link to={'/course'}>Course</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Header
