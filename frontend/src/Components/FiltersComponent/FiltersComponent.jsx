import React, { useContext, useEffect, useState } from 'react'
import CheckBox from '../TextFieldComponent/CheckBox'
import { Context } from '../../StateManagement/ContextAPI';
import { Slider } from '@mui/material';

const FiltersComponent = () => {

    const { productData } = useContext(Context);

    //category select
    const [selectedFiltersCategory, setSelectedFiltersCategory] = useState([]);
    const [selectedFilterColors, setSelectedFiltersColors] = useState([]);
    const [selectedFilterSizes, setSelectedFiltersSizes] = useState([]);
     //lowprice
     const [lowPrice, setLowPrice] = useState(null);
     const [highPrice, setHighPrice] = useState(null);
 
     const [priceValue, setPriceValue] = useState([]);

    console.log(selectedFiltersCategory,selectedFilterColors,selectedFilterSizes,priceValue);


   



    //dynamic category
    //dymic colors
    const [category, setCategory] = useState([]);
    const [color, setColor] = useState([]);
    const [sizes,setSizes]=useState([]);





    useEffect(() => {

        if (productData?.length) {

            //1. get possible category from products
            const allCategories = productData?.map(item => item.productCategory);
            const uniqueCategories = [...new Set(allCategories)];
            setCategory(uniqueCategories);

            //get low price from all products
            //2.  Get all prices
            const prices = productData.map(item => Number(item.price)).filter(p => typeof p === 'number');
            const min = Math.min(...prices);
            const max = Math.max(...prices);


            //set Low price and set High price
            setLowPrice(min);
            setHighPrice(max);
            setPriceValue([min, max]);


            //get all unique  colors from each products colors array
            // 3. Get all unique colors
            const allColors = productData.flatMap(item => item.colors || []);
            const uniqueColors = [...new Set(allColors)];
            setColor(uniqueColors);


            //4. all sizes
            const allSizes=productData.flatMap(item=>item.sizes||[]);
            const uniqueSizes=[...new Set(allSizes)];
            setSizes(uniqueSizes);


        }
    }, [productData]);



    return (
        <div className='flex flex-col gap-y-5 shadow-2xs border border-gray-200 hidden md:block  p-5 md:px-10'>
            <div className='flex flex-col gap-y-1'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Category</h1>
                <div className='flex flex-col gap-y-1'>
                    {
                        category?.map((category, index) => <CheckBox label={category} name={category} selected={selectedFiltersCategory} setSelected={setSelectedFiltersCategory} key={index} />)
                    }

                </div>
            </div>

            <div className='w-[250px] flex flex-col'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Price</h1>
                <Slider
                    getAriaLabel={() => 'Price Range'}
                    value={priceValue}
                    onChange={(e, newValue) => setPriceValue(newValue)}
                    valueLabelDisplay="auto"
                    min={lowPrice}
                    max={highPrice}

                />
            </div>

            <div className='flex flex-col gap-y-1'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Colors</h1>
                <div className='flex flex-col gap-y-1'>
                    {
                        color?.map((color, index) => <CheckBox label={color} name={color} selected={selectedFilterColors} setSelected={setSelectedFiltersColors} key={index} />)
                    }

                </div>
            </div>


            <div className='flex flex-col gap-y-1'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Sizes</h1>
                <div className='flex flex-col gap-y-1'>
                    {
                        sizes?.map((size, index) => <CheckBox label={size} name={size} selected={selectedFilterSizes} setSelected={setSelectedFiltersSizes} key={index} />)
                    }

                </div>
            </div>

        </div>
    )
}

export default FiltersComponent