import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react';
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {

  const pastes = useSelector((state) =>
  state.paste.pastes);
  const [searchTerm , setSearchTerm] = useState('');
  const dispatch = useDispatch();

  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())  //har ek paste me ye wali condition check karo paste ka jo title h to search term h ya nhi  mil gayi to thik h or nahi mili to fir kuch problem h
);

function handleDelete(pasteId) {
  dispatch(removeFromPastes(pasteId));          //for deletion a paste
}

function hadleShare() {
   if (navigator.share) {
      navigator.share({
        title: "Paste title",
        text: "Check this out!",
        url: "https://example.com",
      });
    } else {
      alert("Sharing not supported in this browser.");
    }
  };

return (
    <div>
    <input className='p-2 rounded-2xl w-[600px] mt-5 bg-gray-900'
    type='search'
    placeholder='Search here'
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    />

    <div className='flex flex-col gap-5 mt-5'>
      {
    filterData.length > 0 &&    //map se card create hoga
    filterData.map (
   (paste) => 
      <div className='border m-3 p-2 rounded-2xl hover:bg-gray-800'>
        <div>
        {paste.title}
        </div>
        <div>
          {paste.content}
        </div>

        <div className='flex flex-row gap-8 place-content-evenly'>
          <button>
            <a href={`/?pasteId=${paste?._id}`}>
              Edit
            </a>
          </button>

          <button>
            <a href={`/pastes/${paste?._id}`}>
             View
             </a>
          </button>

          <button onClick={() => handleDelete(paste._id)}>
            Delete
          </button>

          <button onClick={(handleCopy => {
            navigator.clipboard.writeText(paste?.content)
            toast("✅ Copy To ClipBoard  Successfully!", {
      duration: 2000,
      style: {
        border: "1px solid #4caf50",
        padding: "16px",
        color: "#4caf50",
        background: "#111",
        borderRadius: "12px",
        fontWeight: "bold",
      }
      },)
          })}>
            Copy
          </button>

          <button onClick={hadleShare}>
            Share
          </button>

        </div>
        <div>
          {paste.createAt}
        </div>
        </div>
        
    ) 
   
}
</div>
</div>
)
}

export default Paste
