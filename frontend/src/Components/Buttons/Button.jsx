import React from 'react'

const Button = ({type,text,width,color,bgColor,borderColor,borderRadius,fontWeight,textShadow}) => {
  return (
      <button type={type} className={` text-[15px]  ${color?`${color}`:'text-[#fff]'} ${textShadow&&textShadow}   ${width&&width}   ${borderColor&&`border ${borderColor}`}   py-2 cursor-pointer px-3    ${bgColor?`${bgColor}`:' bg-[#F9C301]'}   ${borderRadius?borderRadius:'rounded-sm'}  ${fontWeight?fontWeight:'font-normal'}`}>{text}</button>
  )
}

export default Button