import React from 'react'
import SubFooter from '../Components/commonComponent/SubFooter'
import { useLocation } from 'react-router';
import DealersCard from '../Components/commonComponent/Cards/DealersCard';
import HeadersComponent from '../Components/commonComponent/HeadersComponent';

const DealersPage = () => {
    const location=useLocation();
    const path = location.pathname;
    const pathSegments = path.split('/');
    const mainPath = pathSegments[1];

  return (
    <div className='mt-28 flex flex-col  pt-6 '>
         <HeadersComponent path={mainPath} heading={"Shop By Category"} paragraph={'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  '}/>
         <div className='md:px-20 grid md:grid-cols-4 gap-3 md:p-2 p-5 md:my-8 my-5'>
            {
                [1,2,3,4].map((item,index)=><DealersCard path={mainPath} key={index}/>)
            }
         </div>
         <HeadersComponent path={mainPath} heading={"Become a Dealer"} paragraph={'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea '} button={"Contact Us"}/>
    </div>
  )
}

export default DealersPage