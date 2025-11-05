import React from 'react'
import { useState } from 'react'
import axios from 'axios'

function Create({onAdd}) {
    const [task,setTask]=useState();
    const handle=()=>{
        axios.post('http://localhost:3000/add',{task:task})
        .then(() => {
        setTask("");
        onAdd();  
      })
        .catch(err=>console.log(err))
    }
     

  return (
    <div>
        <input type="text" placeholder='enter task' onChange={(e)=>setTask(e.target.value)}/>
        <button type='button' onClick={handle} >add</button>
    </div>
  )
}

export default Create