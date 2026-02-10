import React from 'react'

const Category = ({finalCategory, setCatName}) => {

    const cat = finalCategory.map((v,i)=>{
      return (
            <li key={i} onClick={()=>setCatName(v.slug)} className='bg-[#ccc] p-[7px] cursor-pointer text-[20px] font-serif mb-2'>
                {v.name}
            </li>
            )
    }
    )
     
  return (
    <div>
        <h3 className='text-[25px] font-[500] p-[10px]'>Product Category</h3>
        <ul>
            {cat}
        </ul>
    </div>
  )
}

export default Category