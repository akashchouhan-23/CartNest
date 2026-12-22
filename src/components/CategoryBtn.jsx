import React from 'react'

const CategoryBtn = ({setCategory , SortType , setSortType , Category}) => {

  let HandleSort = (e) => {
    setSortType(e.target.value)
  }

  return (
    <div className='flex justify-between items-center mt-6 h-20 pl-4 pr-4 bg-[#F9F1E6] rounded-xl border border-[#a7a7a7]  px-4 '>
      <div id='category-container' className='flex gap-4 items-center'>
       <button className="bg-white cursor-pointer rounded-xl h-8 px-4 border flex items-center justify-center border-[#808080] w-fit">All</button>

        <button onClick={()=> setCategory("Electronics")} className={`${Category === "Electronics" ? "bg-[#235d41] text-[#ffff] " : "bg-[#ffff] " } rounded-xl h-8 border px-4 cursor-pointer flex items-center justify-center border-[#808080] w-auto`}>Electronics</button>
        <button onClick={()=> setCategory("Fashion")} className={`${Category === "Fashion" ? "bg-[#235d41] text-[#ffff] " : "bg-[#ffff] " } rounded-xl h-8 border px-4 cursor-pointer  flex items-center justify-center border-[#808080] w-auto`}>Fashion</button>
        <button onClick={()=> setCategory("Home")} className={`${Category === "Home" ? "bg-[#235d41] text-[#ffff] " : "bg-[#ffff] " } rounded-xl h-8 border px-4 cursor-pointer flex items-center justify-center border-[#808080] w-auto`}>Home</button>
        <button onClick={()=> setCategory("Accessories")} className={`${Category === "Accessories" ? "bg-[#235d41] text-[#ffff] " : "bg-[#ffff] " } rounded-xl h-8 border px-4 cursor-pointer flex items-center justify-center border-[#808080] w-auto`}>Accessories</button>

      </div>

      <div id='sort-container'  className='bg-white h-10 rounded-2xl  border flex px-4 items-center justify-center border-[#808080] w-auto'>
        <label htmlFor="sort">Sort By </label>
        <select className='outline-0 cursor-pointer text-green-800 font-semibold' value={SortType} onChange={HandleSort} >
          <option className='cursor-pointer' value="fetured">All : Featured Product</option>
          <option className='cursor-pointer' value="low-to-high">Price : Low to High</option>
          <option className='cursor-pointer' value="high-to-low">Price : High to Low</option>
          <option className='cursor-pointer' value="high-to-low-rating">Rating : High to Low </option>
        </select>
      </div>
    </div>
  )
}

export default CategoryBtn
