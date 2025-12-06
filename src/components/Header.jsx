import { CiShoppingCart } from "react-icons/ci";

import React from 'react'

const Header = () => {
  return (
    <div className='flex bg-white shadow-lg border border-b border-gray-300 px-8 py-4 items-center justify-between md:justify-evenly'>
      <span>
        <h1 className='text-2xl text-blue-700 font-bold'>Tienda Virtual</h1>
      </span>

      <span>
        <button className='flex items-center gap-2 border border-blue-700 px-4 py-2 rounded-lg hover:bg-blue-700 hover:text-white transition-colors duration-300 cursor-pointer'>
            <CiShoppingCart className="size-8 text-blue-700 hover:text-white"/>
        </button>
      </span>
    </div>
  )
}

export default Header
