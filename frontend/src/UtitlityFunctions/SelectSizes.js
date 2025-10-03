

export const SelectSizesFunction=(productId,size,setSelectedSizes)=>{
    setSelectedSizes(prev => {
        const prevSizes = prev[productId] || [];
  
        // If size is already selected, remove it; otherwise add it
        const newSizes = prevSizes.includes(size)
          ? prevSizes.filter(s => s !== size)
          : [...prevSizes, size];
  
        return {
          ...prev,
          [productId]: newSizes,
        };
      });
}