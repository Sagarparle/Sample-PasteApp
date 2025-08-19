import React from "react";
import {createBrowserRouter, RouterProvider,} from "react-router-dom";
import './App.css'
import Home from "./components/Home";
import NB from  "./components/NB";
import Paste from "./components/Paste";
import Viewpaste from "./components/Viewpaste";


const router =  createBrowserRouter(
  [
    {
      path:"//",
      element: 
      <div>
        <NB/>     
        <Home/>
      </div>
    },

    {
       path:"/pastes",
      element:
      <div>
        <NB/>
        <Paste/>
      </div>
    },

    {
        path:"/pastes/:id",
      element:
      <div>
        <NB/>
        <Viewpaste/>
      </div>
    }
  ]
)

function App() {
 

  return (
   
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
