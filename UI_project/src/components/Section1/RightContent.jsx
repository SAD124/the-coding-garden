import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-[70%] p-6 flex flex-nowrap overflow-x-auto rounded-4xl gap-5 justify-start scroll-smooth'>
        {
            props.users.map((elem, idx)=>{
                return(
                        <RightCard img={elem.img} color={elem.color} tag={elem.tag} id={idx} key={idx}/>
                )
            })
        }
    </div>
  )
}

export default RightContent