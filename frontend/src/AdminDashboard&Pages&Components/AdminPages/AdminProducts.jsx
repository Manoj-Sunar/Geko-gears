import React, { useContext } from 'react'
import Button from '../../Components/Buttons/Button'
import { Context } from '../../StateManagement/ContextAPI'
import ProductCard from '../../pages/ProductPage/ProductComponent/ProductCard';
import { Link } from 'react-router';
import Paginations from '../../Components/FiltersComponent/Paginations';

const AdminProducts = () => {
  const { productData, setProductData } = useContext(Context);

  return (
    <div className='md:mt-[158px] mt-50 md:p-10 p-1  overflow-x-hidden flex flex-col md:gap-y-10 gap-y-5 w-full'>
      <div className='flex justify-between px-2'>
        <h1 className='text-2xl font-bold text-shadow-2xs text-[#1e1e1e]'>All Products</h1>
        <Link to={`/admin/addproduct`}>

          <Button type={'button'} text={'Add Products'} bgColor={'bg-[#F9C301]'} color={'text-[#1e1e1e]'} borderColor={'border-[#1e1e1e]'} width={'w-[130px]'} borderRadius={'rounded-lg'} fontWeight={'font-medium'} />
        </Link>
      </div>

      <div className='flex flex-col gap-y-1 md:w-fit w-full'>


        <div className='grid md:grid-cols-4 grid-cols-2'>
          {
            productData?.map((item, id) => <ProductCard productData={item} borderColor={'border-[#f9c301]'} key={id} />)
          }
        </div>

        <div className='w-full  flex justify-end py-1'>
          <Paginations />
        </div>
      </div>
    </div>
  )
}

export default AdminProducts