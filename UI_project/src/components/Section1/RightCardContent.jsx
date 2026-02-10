import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 w-full h-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center font-semibold text-2xl'>{props.id + 1}</h2>
            <div>
                <p className='text-shadow-2xs text-lg leading-relaxed text-white mb-14'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ut accusamus officia dolorum optio ex adipisci.</p>
            
            <div className='flex justify-between'>
                <button style={{backgroundColor: props.color}} className=' text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button className=' text-white font-medium px-4 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
            </div>
        </div>
  )
}

export default RightCardContent