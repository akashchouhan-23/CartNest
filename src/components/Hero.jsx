import React from 'react'
import SmartWatchImg from "../assets/smartwatch.png"
import FashionImg from "../assets/Fashion.png"
import HeadphoneImg from "../assets/Headphone.png"

const Hero = () => {
  return (
    <div className='w-scren pt-4 pb-4 h-100 shadow-[0_0_10px_rgba(0,0,0,0.55)]  rounded-2xl items-center overflow-x-auto pl-6 pr-6  flex gap-4 scrollbar-none [&::-webkit-scrollbar]:hidden'>
        
        <img className='bg-amber-400 shadow shadow-[#11111147] h-80 rounded-2xl shrink-0  w-150' src={HeadphoneImg} alt="HeadPhone" />
        <img className='bg-[#ce1f1f] shadow shadow-[#11111147] h-80 rounded-2xl shrink-0 w-150' src={SmartWatchImg} alt="SmartWatch" />
        <img className='bg-[#00ff26] shadow shadow-[#11111147] h-80 w-150  shrink-0 rounded-2xl' src={FashionImg} alt="Backpack" />
    </div>
  )
}

export default Hero
