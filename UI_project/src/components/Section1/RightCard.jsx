import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 shrink-0 rounded-4xl overflow-hidden relative'>
        <img src={props.img} className='h-full w-full object-cover object-center' alt="" />
        <RightCardContent tag={props.tag} id={props.id} color={props.color}/>
    </div>
  )
}

export default RightCard