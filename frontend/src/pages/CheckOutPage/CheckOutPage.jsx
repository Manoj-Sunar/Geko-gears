import React, { useState } from 'react'

import {Link} from "react-router";
import LabelInputField from '../../Components/TextFieldComponent/LabelInputField';
import Button from '../../Components/Buttons/Button';
import ProductOrders from './CheckOutPageComponent/ProductOrders';

const CheckOutPage = () => {
    const [billing, setBilling] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        region: "",
        address: "",
    });

    const handleCheckoutForm = (e) => {
        e.preventDefault();
        console.log(billing);
    }

    return (
        <div className='md:mt-28 mt-40 md:pl-35  flex flex-col md:flex-row items-start justify-between'>
            <div className='md:w-[45%] w-full p-8  border rounded-sm shadow-xs border-gray-100 my-auto' >
                <h1 className='text-[#303030] text-2xl font-bold'>Billing Details</h1>
                <form onSubmit={handleCheckoutForm} className='w-full flex flex-col gap-3 '>
                    <div className='w-full flex flex-col md:flex-row gap-x-2 '>
                        <LabelInputField label={"First Name"} name={'firstName'} value={billing.firstName} setState={setBilling} />
                        <LabelInputField label={"Last Name"} name={'lastName'} value={billing.lastName} setState={setBilling} />
                    </div>
                    <LabelInputField label={'Email'} name={"email"} value={billing.email} setState={setBilling} />
                    <LabelInputField label={'Phone Number'} name={"phoneNumber"} value={billing.phoneNumber} setState={setBilling} />
                    <LabelInputField label={'Region/City'} name={"region"} value={billing.region} setState={setBilling} />
                    <LabelInputField label={'Address'} name={"address"} value={billing.address} setState={setBilling} />

                   <Link to={'/select-payment-methods'} className='w-full'>  <Button type={'submit'} width={'w-full'} color={'#1E1E1E'} text={'Place Order'} fontWeight={'font-medium'} textShadow={"text-shadow-xs"}/></Link>
                </form>
            </div>

            <div className='md:w-[40%] w-full'>
                <ProductOrders/>
            </div>
        </div>
    )
}

export default CheckOutPage