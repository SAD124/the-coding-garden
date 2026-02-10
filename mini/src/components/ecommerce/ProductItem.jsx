import React from 'react'

const ProductItem = ({pdata}) => {
    return (
            <div className='shadow-lg text-center pb-4'>
                <img src={pdata.thumbnail} className='w-[100%] h-[250px]' alt="" />
                <h4>{pdata.title}</h4>
                <b>Rs {pdata.price}</b>
            </div>
    )
} 

export default ProductItem