import React, { useEffect, useState } from 'react'

export const PrograssBar = ({target}:{target:number}) => {

     const [prograss,setPrograss]=useState(0)

    useEffect(()=>{


        setTimeout(()=>{
            setPrograss(target)
        },1000)

     
      
    },[])
  return (
     <div className='prograss-bar'>
            <div style={{transform:`translateX(${prograss-100}%)`,color:prograss <5 ?"black":'white'}} className='prograss'>
                 <p className='count'>{prograss}%</p>
            </div>
            
        </div>
  )
}
