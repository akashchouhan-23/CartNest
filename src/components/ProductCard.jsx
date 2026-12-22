import React, { useState } from "react";

const ProductCard = ({val}) => {
  return (
    <div className=" mt-6 h-full  ">
      <div className=" border bg-[#F9F1E6] border-[#a9a9a9] rounded-xl  w-70  h-max flex  flex-col ">
        <img
          className="w-full cursor-pointer object-fit rounded-xl h-50"
          src={val.img}
          alt=""
        />


        <div className="p-3 flex flex-col gap-2">

          <div className="flex items-center justify-between" >
            <p className=" text-sm text-[#686868] font-semibold mt-1 ">{val.category}</p>
            <h2 className="text-sm font-semibold text-[#686868]">Rating : {val.rating.rate} <span>({val.rating.count})</span></h2>
          </div>


          <h1 className="self-start cursor-pointer text-2xl line-clamp-1 font-semibold ">{val.title}</h1>
          
          <p className="self-start text-base font-semibold text-[#686868] "><i className="ri-shopping-bag-4-fill text-green-800"></i> 1.2k bought in past month</p>
          <h1 className="text-3xl font-semibold self-start "> ₹{val.price} <span className="line-through text-xl text-[#686868] ">₹{val.oldPrice}</span></h1>

          <button className="flex gap-2 rounded-xl h-10 w-auto justify-center  items-center text-[#ffff] bg-[#1F5C3F] font-semibold text-md cursor-pointer"><i className="ri-shopping-cart-line font-semibold text-md "></i>Add to Cart</button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
