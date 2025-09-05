import React, { useEffect, useState } from 'react'
import { PrograssBar } from './PrograssBar'

export const Container = () => {

  const dataBar=[0,10,20,30,40,50,60,70,80,90,100]

   
  return (
    <div className='conatiner'>
      {dataBar.map((item,index)=>(
         <PrograssBar key={index} target={item}/>

      ))}
     
      
       
       
    </div>
  )
}
