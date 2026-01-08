import React, { useState } from "react";

function App(){
  const [open,setOpen] = useState(false)
  return(
    <div className="h-screen flex items-center justify-center bg-gray-300 ">
      <button onClick={()=>{setOpen(true)}} className="bg-blue-500 px-5 py-3 rounded-2xl text-2xl font-bold">Open Modal</button>

      {open && (

      <div className="bg-black fixed inset-0 flex items-center justify-center">
      <div className="bg-white rounded-2xl w-80 text-center p-6">
        <h1 className="font-bold mt-2 text-2xl">Model Title</h1>
        <p className="mt-4">this is a simple modal popup</p>
        <button onClick={()=>setOpen(false)} className="bg-red-500 px-5 py-2 rounded-xl mt-6">Close</button>
      </div>
      </div>
      )}
    </div>
  )
}
export default App