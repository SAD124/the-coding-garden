import { useEffect, useState } from 'react';
import axios from 'axios';
import Category from './Category';
import ProductItem from './Productitem';

const SearchFilter = () => {
    let [finalCategory, setFinalCategory] = useState([])
    let [finalProducts, setFinalProducts] = useState([])
    let [catName, setCatName] = useState('')

    let getCategory = ()=>{
        axios.get('https://dummyjson.com/products/categories').then((res)=>res.data).then((finalRes)=>{
            setFinalCategory(finalRes)
        })
    }

    let getProducts = ()=>{
        axios.get('https://dummyjson.com/products').then((proRes)=>proRes.data).then((finalRes)=>{
            setFinalProducts(finalRes.products)
        })
    }

    useEffect(()=>{
        getCategory()
        getProducts()
    }, [])

    useEffect(()=>{
        if(catName!==""){
            axios.get(`https://dummyjson.com/products/category/${catName}`).then((proRes)=>proRes.data).then((finalRes)=>{
            setFinalProducts(finalRes.products)
            })
        }
    }, [catName])

    let pItems = finalProducts.map((products, i)=>{
        return(
            <ProductItem key={i} pdata={products}/>
        )
    })
return (
    <>
        <div className='py-[40px]'>
            <div className='max-w-[1320px] mx-auto'>
                <h1 className='text-center text-[40px] mt-[30px] font-bold mb-[30px]'>Our Products</h1>
                {/* category+product */}
                <div className='grid grid-cols-[30%_auto] gap-[20px]'>

                    {/* category */}
                    <div>
                        <Category finalCategory={finalCategory} setCatName={setCatName}/>
                    </div>

                    {/* product */}
                    <div>
                        <div className='grid grid-cols-3 gap-4'>
                            {
                                finalProducts.length>=1 ? pItems : 'No product found'
                            }
                        </div>
                     </div>
                </div>
            </div>
        </div>  
    </>
  )
}

export default SearchFilter