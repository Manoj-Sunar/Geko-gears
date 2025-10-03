import React, { useState } from 'react'
import HeadersComponent from '../Components/commonComponent/HeadersComponent';
import { useLocation } from 'react-router';
import InputField from '../Components/TextFieldComponent/InputField';
import TextAreaField from '../Components/TextFieldComponent/TextAreaField';
import Button from '../Components/Buttons/Button';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ContactCard from '../Components/ContactPageComponent/ContactCard';
import SubFooter from '../Components/commonComponent/SubFooter';

const Cantactpage = () => {
    const [InputContactDetails, setInputContactDetails] = useState({
        fullName: "",
        contactNumber: "",
        email: "",
        message: "",
    });

    const location = useLocation();
    const path = location.pathname;
    const pathSegments = path.split('/');
    const mainPath = pathSegments[1];


    const handleContactSubmitForm=(e)=>{
        e.preventDefault();
        console.log(InputContactDetails);
    }

    const data=[
        {
            icon:<LocationOnOutlinedIcon sx={{fontSize:'16px'}}/>,
            status:'Visit us',
            value1:'Flagship Store',
            value2:'Thamel Kathmandu, 44600',
            
        },
        {
            icon:<LocationOnOutlinedIcon sx={{fontSize:'16px'}}/>,
            status:'Visit us',
            value1:'Flagship Store',
            value2:'Thamel Kathmandu, 44600',

        },
        {
            icon:<LocationOnOutlinedIcon sx={{fontSize:'16px'}}/>,
            status:'Visit us',
            value1:'Flagship Store',
            value2:'Thamel Kathmandu, 44600',

        },
        {
            icon:<LocationOnOutlinedIcon sx={{fontSize:'16px'}}/>,
            status:'Visit us',
            value1:'Flagship Store',
            value2:'Thamel Kathmandu, 44600',

        },
    ]


    return (
       <>
        <div className='md:mt-28 md:px-25 md:py-15 py-3 w-full flex flex-col gap-y-5 mt-40 p-2'>
            <div className='md:w-fit md:mx-auto flex flex-col gap-y-2 md:p-5'>
                <h1 className='text-[#F9C301] font-bold text-3xl'>Contact Us</h1>
                 <div className='grid md:grid-cols-4 gap-3 grid-cols-2 p-2 w-full'>
                    {
                      data.map((item,index)=><ContactCard     data={item} key={index}/>)
                    }
                 </div>
            </div>

            <div className='flex flex-col items-center justify-center gap-y-3 p-3'>
                <HeadersComponent path={mainPath} heading={"Get in Touch"} paragraph={'Visit Our Authorized Dealers across Nepal to experience our products in person. Our partners offer expert advice, product demonstration and after-sales support  '} />
                <div className='border border-gray-300 shadow-xs rounded-sm p-5  md:w-[45%] w-full mx-auto'>
                    <form onSubmit={handleContactSubmitForm} className='flex flex-col w-full gap-y-2'>
                        <InputField type='text' label={'Full Name'} name={'fullName'} placeholder={"full name"} value={InputContactDetails.fullName} setState={setInputContactDetails} />
                        <InputField type='number' label={'Contact Number'} name={'contactNumber'} placeholder={"contact Number"} value={InputContactDetails.contactNumber} setState={setInputContactDetails} />
                        <InputField type='text' label={'Email'} name={'email'} placeholder={"Email"} value={InputContactDetails.email} setState={setInputContactDetails} />
                        <TextAreaField type='text' label={'Message'} name={'message'} placeholder={"message"} value={InputContactDetails.message} setState={setInputContactDetails} rowValue={6} />
                        <Button type={'submit'} text={"Submit"} />
                    </form>
                </div>

            </div>
        </div>

        <SubFooter path={mainPath}/>
       </>
    )
}

export default Cantactpage