import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-hot-toast';
import { generatePath } from 'react-router-dom';

const initialState = {
    pastes:localStorage.getItem("pastes") 
    ? JSON.parse(localStorage.getItem("pastes")) 
    : []    //Hum ise passs karke lelenge verna empty array
}

export const pasteSlice = createSlice({
  name: 'pastes',
  initialState ,
  reducers: {
    addToPastes: (state,action) => {
    const paste = action.payload;    //action k payload me snd kiya hoga
    //check - paste already exist wala case
    state.pastes.push(paste);        //list of paste me ise add kr do push current paste
    localStorage.setItem("pastes",JSON.stringify(state.pastes));    //local storage me store kr denge
    toast("✅ Paste Created Successfully!", {
      duration: 1000,
      style: {
        border: "1px solid #4caf50",
        padding: "16px",
        color: "#4caf50",
        background: "#111",
        borderRadius: "12px",
        fontWeight: "bold",
      },
    })
    },

    updateToPastes: (state,action) => {
     const paste = action.payload;      
     const index = state.pastes.findIndex((item) =>   //index check krege kha pr exist hai or -1 hoga to isme nahi h pehle se
      item._id === paste._id)

     if(index >=0) {

      state.pastes[index] = paste   //valid h to state me update ho jayga paste

      localStorage.setItem("pastes" , JSON.stringify(state.pastes))

      toast("Paste updated",{duration:1000})
     }
    },

    resetAllPastes: (state, action) => {
    state.pastes =[];

    localStorage.removeItem("pastes");
       
    },

    removeFromPastes: (state,action) => {
    const pasteId = action.payload;    //payload mese paste ko nikala

    console.log(pasteId);
    const index = state.pastes.findIndex((item) =>
    item._id === pasteId);     //check kregre is wale ka index kya ha

    if(index >= 0) {
      state.pastes.splice(index , 1);   //exist krega to delet kra dega or nayi state ko LS me store kara dennge

      localStorage.setItem("pastes", JSON.stringify(state.pastes));  //update kra denge newk ko

      toast("Paste deleted")      
    }

    }
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes,removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer