import React, { useState } from 'react'
import logo from "../assets/logo.png"

const Navbar = () => {

    let [SearchValue , setSearchValue ] = useState({})

    let handlechnage = (e) => {
        setSearchValue(e.target.value)
    }

    console.log(SearchValue)

  return (
    <div className='sticky top-0 z-50'>
        <nav className='h-22 w-full  bg-white shadow-md flex justify-center rounded-2xl items-center gap-10 px-6'>
            <div id='logo'>
                <img src={logo} className="h-10 object-contain" alt="" />
            </div>

            <div id='search-box' className='flex items-center pl-4 gap-3 rounded-xl h-10 w-150 border-2 border-[#b6b6b6]'>
                <button className='text-xl text-[#1F5C3F] cursor-pointer'><i className="ri-search-line "></i></button>
                <input onChange={handlechnage} className="outline-0 "type="text" placeholder='Search products...' />
            </div>

            <div id='links' className='flex gap-6'>
                <a className='font-semibold text-md hover:text-amber-600 hover:underline hover:underline-offset-8 hover:font-semibold' href="#">Home</a>
                <a className='font-semibold text-md  hover:text-amber-600 hover:underline hover:underline-offset-8 hover:font-semibold' href="#">Shop</a>
                <a className='font-semibold text-md  hover:text-amber-600 hover:underline hover:underline-offset-8 hover:font-semibold' href="#">Deals</a>
                <a className='font-semibold text-md  hover:text-amber-600 hover:underline hover:underline-offset-8 hover:font-semibold' href="#">About</a>
            </div>

            <div className='flex gap-4'>
                <div id='cart-btn' className='flex gap-2 w-26 rounded-xl h-10 justify-center cursor-pointer items-center text-[#ffff] bg-[#1F5C3F]'>
                <i  className="ri-shopping-cart-line font-semibold text-md "></i>
                <button className='font-semibold text-md cursor-pointer'>Cart</button> 
            </div>
            
            <div id='profile' className='flex gap-2 w-10 rounded-[50%] h-10 justify-center cursor-pointer items-center text-[#ffff] bg-[#1F5C3F]'>
                <button><i className="ri-user-3-fill text-2xl"></i></button>
            </div>

            </div>

        </nav>
    </div>
  )
}

export default Navbar
