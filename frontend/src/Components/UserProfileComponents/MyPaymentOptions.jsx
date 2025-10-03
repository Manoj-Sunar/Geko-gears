import React from 'react'
import Button from '../Buttons/Button'
import { AddPaymentMethods } from '../PaymentMethods/PaymentMethods'


const MyPaymentOptions = () => {
    return (
        <div className='flex flex-col  md:w-[60%]'>

            <div className='border border-gray-200 rounded-md shadow-sm p-8 flex flex-col gap-y-5'>


                <div className='flex items-center justify-between  '>
                    <h1 className='text-xl font-bold text-[#303030]'>My Payment Options</h1>
                    <Button type={'button'} text={'Add Payment Method'} color={'text-gray-500'} bgColor={'bg-[#FEF9E6]'} width={'w-[200px]'} borderColor={'border-[#757575]'} />
                </div>


                <div className=''>
                    <AddPaymentMethods />
                    <AddPaymentMethods />
                </div>

            </div>
        </div>
    )
}

export default MyPaymentOptions