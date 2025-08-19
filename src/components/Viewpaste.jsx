import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams  } from 'react-router-dom';
import { addToPastes, pasteSlice, updateToPastes } from '../redux/pasteSlice';
import { useDispatch, useSelector } from "react-redux";


const Viewpaste = () => {

  const {id} = useParams() //id nikal lenge

  const allPastes = useSelector((state) => state.paste.pastes)//fetch krege paste ko 

const paste = allPastes.filter((p) => p._id === id)[0] //useParams ne jo id di h vo bani padi h agar


  return (
   <div>
    <div className='flex flex-row place-content-between'>
      <input className='p-2 rounded-2xl bg-gray-600  w-[65%] pl-5 '
      type="text" 
      placeholder='Enter Title Here'
      value={paste.title}   //title ki place pr 
      disabled    //dis q ki huum is input field me kuch likh na paye
      onChange={(e) => setTitle(e.target.value)}
      />

      {/* <button onClick={createPaste} > 
      {
        pasteId ? "Update My Paste" : "Create My Paste"
      }
      </button> */}
</div>
<div>
  <textarea className='bg-gray-900 rounded-2xl mt-8 pt-4 min-w-[500px] pl-5'
   value={paste.content}    //content ki place par
   placeholder='Enter content here'
   disabled  //kuch likh n pao
   onChange={(e) => setValue(e.target.value)}
   rows={15}
  />
</div>

    </div>
  )
}

export default Viewpaste
