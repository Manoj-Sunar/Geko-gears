import React from 'react';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import DateRangeOutlinedIcon from '@mui/icons-material/DateRangeOutlined';

const BlogHero = () => {
    return (
        <div className='flex md:gap-x-5 gap-y-1  flex-col-reverse md:flex-row px-3'>
            <div className={`md:w-[45%] w-full flex flex-col gap-y-4 py-5 pb-15 justify-between `}>
                <div className='flex flex-col gap-y-2 '>
                    <CommomGear gap={"5"}/>
                    <h1 className='text-[#221612] font-medium text-2xl d-block'>Essentials Gear for High Altitude Trekking in Nepal</h1>
                </div>
                


                <div>
                    <p className='text-[#4D5154] text-[16px]'>Discover the most have equipment for conquering the himalayan trails comfortably and safely Discover the most have equipment for conquering the himalayan trails comfortably and safely Discover the most have equipment for conquering the himalayan trails comfortably and safely</p>
                </div>
            </div>
            <div className='md:w-[55%] w-full'>
                <img src='/blog.jpg' className='w-full h-full object-cover shadow-xs'/>
            </div>
        </div>
    )
}

export default BlogHero



export const CommomGear=({gap})=>{

    return(
        <div className={`flex ${gap} gap-x-${gap}`}>
        <button className='flex items-center text-[15px] gap-x-1'>
            <PeopleOutlineOutlinedIcon sx={{ fontSize: '16px' }} />
            <span>Raj Sharma</span>
        </button>
        <button className='p-[2px] text-center px-3 rounded-sm text-[#434343] text-[13px] bg-gray-200'>Gear Guides</button>
        <button className='p-[2px] flex items-center gap-x-1 text-[13px]'>
            <DateRangeOutlinedIcon sx={{ fontSize: '16px' }} />
            <span>April 28,2025</span>
        </button>
    </div>
    )
}