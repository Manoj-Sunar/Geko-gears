import React from 'react';
import DateRangeIcon from '@mui/icons-material/DateRange';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
const CardAdventureStories = () => {
    return (
        <div className='relative   border-gray-500 shadow-sm rounded-md'>
            <div className='w-full md:h-[260px] h-[200px]'>
                <img src={"https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__"} className='w-full h-full object-cover rounded-tl-md rounded-tr-md' />
            </div>
            <div className='flex flex-col py-3 shadow-xs border-l border-r border-b border-gray-300  rounded-br-md rounded-bl-md md:px-3 px-1 gap-y-3 bg-gray-50 text-[15px]'>
                <div className='text-[15px] flex flex-col md:flex-row md:items-center md:gap-x-4 gap-y-1'>
                   <button className='text-[#434343] bg-gray-200 py-1 px-2 rounded-sm w-fit'>Gear Guides</button>
                   <button className='flex items-center gap-x-2'>
                    <DateRangeIcon/>
                    <span>April 28,2023</span>
                   </button>
                </div>
                <div className='flex flex-col justify-between gap-y-2'>
                    <h3 className='md:text-[15px] text-[14px] text-[#221612] text-shadow-3xs font-bold'>Essentials Gear for High Altitude Trekking in Nepal</h3>
                    <p className='md:text-[15px] text-[14px] text-[#4D5154] '>Discover the most have equipment for conquering the himalayan trails comfortably and safely</p>
                </div>
               
                <div className='flex flex-col md:flex-row justify-between text-[14px] md:text-[15px]'>
                    <button className='flex items-center md:text-[15px] gap-x-1'>
                        <PeopleOutlineOutlinedIcon/>
                        <span>Raj Sharma</span>
                    </button>

                    <button className='flex items-center md:text-[15px] text-[#E5A000] '>
                        <span>Read More</span>
                        <KeyboardArrowRightIcon sx={{fontSize:'16px'}} />
                    </button>
                </div>
            </div>

            
        </div>
    )
}

export default CardAdventureStories