import React from 'react'

const CartUi = () => {
  return (
    <div className='rounded-4xl h-screen w-full '>

        <div className='flex justify-between'>
            <h1 className='text-5xl font-semibold'>Your Cart</h1>
            <button  className='text-red-500 rounded-2xl w-auto pl-2 pr-2 font-semibold text-md cursor-pointer active:text-red-400  hover:font-bold hover:underline hover:underline-offset-8'> <i class="ri-delete-bin-6-line text-xl"></i> Clear Cart</button>
        </div>

        <p className='text-sm  text-[#4f4f4f] mt-2'>Review your picks and checked out when you're ready</p>


        <div className='w-full flex justify-between '>         
                   {/* product add to cart karenge toh isme ayege toh yaha code pe component dena add cart ka */}
            
            <div className='border w-[60%] flex flex-col gap'>

                <div id='Product-Cart' className='flex justify-between bg-[#fcf5ea] pl-4 pr-6 py-2 rounded-2xl w-full border-2 border-[#f2e8d7] '>

                    <div className='flex gap-4'> 

                        <div id="img" className=' border-2 border-[#f2e8d7] shadow-md rounded-2xl overflow-hidden w-30 flex justify-center shrink-0 items-center  h-30'>
                            <img  className=" object-fill w-full h-full " src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTK6XNr86SnpzRZV3ptkk8JF6GgRNKZPYrcsWP3mo3EhuCdi2wp_nZNf9mvC6SRP_sP_fT390XtLIcgPAsnWoHY_2Dw87SUVMA-RKw43dqGLhyyp0YuNoe73g" alt="" /> 
                        </div>
                    
                        <div className='flex gap-1 w-full flex-col'>
                            <h1 className='text-xl font-semibold'>Wireless Headphone By Seller</h1>
                            <h1 className='text-sm  text-[#4f4f4f]'>Electronics • Badge</h1>
                            <h1 className='text-sm bg-[#d5eed3] w-20 pl-2 pr-2 border-[#348655] rounded-lg border text-[#348655]'> <i class="ri-leaf-line"></i> Instock</h1>
                            <h1 className="text-2xl font-semibold  self-start "> ₹2999 <span className="line-through text-sm text-[#686868] ">₹49999</span></h1>
                        </div>

                     </div>



                    <div id='incre-decre-btn' className=' w-auto pl-6  border-l-2 border-[#dbcaaa] gap-4 flex flex-col justify-center items-center'>
                       
                        <div className='flex gap-6  justify-center items-center border-2 bg-[#ffff] border-[#f2e8d7] rounded-2xl pl-4 pr-4'>
                            <button  id='decrement' className='active:text-[#f34906] active:font text-3xl flex justify-center items-center'>-</button>
                            <h1 className='text-lg flex justify-center items-center'>1</h1>
                            <button className='text-2xl active:text-[#0d940b]  flex justify-center items-center' id="increment">+</button>
                        </div>
                        
                        <button  className='text-red-600 w-auto pl-2 pr-2 font-semibold text-sm cursor-pointer hover:text-red-500 active:text-red-400  hover:font-semibold hover:underline hover:underline-offset-8'> <i class="ri-delete-bin-6-line text-base"></i> Remove</button>
                    </div>

                 </div>
            </div> 
        </div>
            
            
        <div className='w-[35%] border-2 bg-[#fcf5ea]'>



         </div>





    </div>
      
    
  )
}

export default CartUi
