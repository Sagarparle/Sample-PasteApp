import React from 'react'
import { NavLink } from 'react-router-dom'
import Home from './Home'

const NB = () => {
  return (
    <div className='flex flex-row gap-42 '> 
      <NavLink
      to={"/"}
      >
        Home
        </NavLink>


      <NavLink
      to={"pastes"}
      >
         Paste
         </NavLink>
    </div>
  )
}

export default NB
