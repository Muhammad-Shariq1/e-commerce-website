import React from 'react'
import avator  from "../assets/avater.png";
import cart  from "../assets/shopping-cart.png";



const Header = () => {
  return (
    <>
      <div  className='w-full h-[32px] bg-[#050203]  text-[#ffffff]   ' >
        <h1 className='text-center' >sign up and get 20% off to your first order. <span className='underline' > sign up now </span></h1>
      </div>
      <div className='w-full h-[72px] bg-[#ffffff] flex  justify-evenly   flex items-center '  >
        <h1 className='font-bold text-[42px] items-center ' >SHOP.CO</h1>
        <ul className='flex  gap-5 items-center '  >
          <li>Shop</li>
          <li>On Sale</li>
          <li>New Arrivals</li>
          <li>Brands</li>
        </ul>
        <input className='border-2   w-[400px] h-[40px] rounded-full items-center ' type="search" />
        <img className='w-[40px] h-[40px]  ' src={avator} alt="www" />
        <img className='w-[40px] h-[40px]  ' src={cart} alt="hjj" />
      </div>
      

    </>
  )
}

export default Header
