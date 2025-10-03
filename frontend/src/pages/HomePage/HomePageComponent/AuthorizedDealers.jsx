import React from 'react'
import DealersCard from '../../../Components/commonComponent/Cards/DealersCard'
import Button from '../../../Components/Buttons/Button'



const AuthorizedDealers = () => {
  return (
    <div className='md:py-15 px-3 py-8 md:p-25 bg-[#E9E9EA] flex flex-col gap-y-5'>
        <div className='flex items-center justify-center flex-col md:gap-y-2 gap-y-5'>
            <h1 className='text-[#1E1E1E] font-bold text-[20px]'>Our Authorized Dealers</h1>
            <p className='text-center text-[15px] md:px-15'>Visit Our Authorized Dealers across Nepal to experience our products in person. Our partners offer expert advice, product demonstration and after-sales support  </p>
            <div className='w-full md:mt-10 grid md:grid-cols-3 gap-3 grid-cols-1'>
               {
                [1,2,3].map((item,index)=> <DealersCard key={index}/>)
               }
            </div>
           <Button type={'button'} text={'View All Dealers'} bgColor={"bg-[#F9C301]"} color={"text-[#1e1e1e]"} fontWeight={"font-medium"} width={"w-[150px]"} borderRadius={"rounded-md"}/>
        </div>
    </div>
  )
}

export default AuthorizedDealers