import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const CounterBtn = ({counter,setCounter}) => {

    const Increase=()=>{
       setCounter(counter + 1);
    }


    const Decrease=()=>{
        if(counter>1){
            setCounter(counter - 1)
        }
    }

  return (
    <div>
        <button className='p-1 px-1 text-[#1E1E1E] flex items-center  border rounded-sm justify-between gap-x-3 border-gray-500 shadow-xs'>
            <RemoveIcon sx={{fontSize:"24px",cursor:'pointer'}} onClick={Decrease} className=''/>
            <span className='text-[18px]'>{counter}</span>
            <AddIcon sx={{fontSize:"24px",cursor:'pointer'}} onClick={Increase} className=''/>
        </button>
    </div>
  )
}

export default CounterBtn