import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams  } from 'react-router-dom';
import { addToPastes, pasteSlice, updateToPastes } from '../redux/pasteSlice';
import { useDispatch, useSelector } from "react-redux";



const Home = () => {
  const [title,setTitle] = useState('');
  const [value, setValue] = useState('')
  const [searchParams , setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch(pasteSlice);
  const allPastes = useSelector((state) => state.paste.pastes);

  
  useEffect(() =>{
    console.log("Inside use effect")
    if(pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId])

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId ||
      Date.now().toString(36),  //new id create date wali 
      createAt:new Date().toISOString(),      //usko save kr lenge
    }

  if(pasteId) {
    //update
    dispatch(updateToPastes(paste));   //from slice c/p - addtodispatch
  }  else{
    //create
    dispatch(addToPastes(paste))   //from slice c/p - addtodispatch
  }

  //after creating or updating sb ko empty ya saaf kr diya h
  setTitle('')
  setValue('')
  setSearchParams({})
  }

  return (
    <div>
    <div className='flex flex-row place-content-between'>
      <input className='p-2 rounded-2xl bg-gray-600  w-[65%] pl-5 '
      type="text" 
      placeholder='Enter Title Here'
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={createPaste} > 
      {
        pasteId ? "Update My Paste" : "Create My Paste"
      }
      </button>
</div>
<div>
  <textarea className='bg-gray-900 rounded-2xl mt-8 pt-4 min-w-[500px] pl-5'
   value={value}
   placeholder='Enter content here'
   onChange={(e) => setValue(e.target.value)}
   rows={15}
  />
</div>

    </div>
  )
}

export default Home
