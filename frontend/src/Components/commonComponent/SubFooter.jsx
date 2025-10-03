import React, { useState } from 'react'

const SubFooter = ({ path, heading, paragraph, button }) => {
  const [email, setEmail] = useState("");

  return (
    <>
      {/* Sub footer */}
      {
        (path === "" || path === "product-details" || path === "blog-page"||path==='contact-page') && <div className='md:py-10 py-5 p-3  md:p-25 bg-[#E9E9EA] flex flex-col md:flex-row items-center gap-y-3 md:justify-between justify-center'>
          <div className='flex md:gap-y-2 flex-col items-center justify-center md:justify-start md:items-start md:w-[40%]'>
            <h1 className='text-[#303030] font-bold md:text-[30px] text-[18px]'>Join Our Adventure</h1>
            <p className='text-[#303030] text-[15px] pr-3 text-center md:text-start'>Subscribe To Our Newsletter for exclusive deals, adventure tips and new products alerts</p>

          </div>
          <div className='flex items-center gap-x-2 md:w-[60%] justify-end'>
            <input type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' className='border border-gray-200 bg-white p-2 rounded-sm shadow-xs outline-none  text-[14px] md:w-[50%]' />
            <button className='bg-[#FCF6E6] text-[#D09200] text-[14px] md:px-8 border rounded-sm p-2 border-[#D09200]'>Shop Now</button>

          </div>
        </div>
      }


      {/* Dealers similar content */}

     
    </>
  )
}

export default SubFooter