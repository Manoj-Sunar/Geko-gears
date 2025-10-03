import React from 'react'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import CardAdventureStories from '../../../Components/commonComponent/Cards/CardAdventureStories';



const AdvantureStory = () => {
  return (
    <div className='md:py-15  md:p-25 px-2 py-5  flex flex-col gap-y-5 w-fit'>
    <div className='flex items-center justify-between '>
    <h1 className=' text-xl text-shadow-xs font-bold text-[#1E1E1E]'>Adventure Stories</h1>
    <button className='text-[15px] text-[#E5A000] cursor-pointer justify-between items-center flex'>
    <span>See less</span>
    <KeyboardArrowRightIcon sx={{fontSize:'18px'}}/>
    </button>
    </div>
    <div className='grid md:grid-cols-3 gap-3 grid-cols-2'>
         {
            [1,2,3].map((item,index)=><CardAdventureStories key={index}/>)
         }
       
    </div>
</div>
  )
}

export default AdvantureStory