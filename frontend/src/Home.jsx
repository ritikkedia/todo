import React from 'react';import Create from './Create';import { useState } from 'react'
import { useEffect } from 'react';import axios from 'axios'
function Home() {
    const [todos,setTodos]=useState([]); const [editTexts, setEditTexts] = useState({});
    const fetchTodos=()=>{axios.get('http://localhost:3000/get')
    .then(result=>setTodos(result.data))
    .catch(err=>console.log(err))}
    useEffect(()=>{fetchTodos()},[])
      const handleUpdate=(id)=>{
        const newTask = editTexts[id];
            axios.put(`http://localhost:3000/update/${id}`,{task:newTask})
            .then(()=>{fetchTodos();
           setEditTexts((prev) => ({ ...prev, [id]: "" })); })
            .catch(err=>console.log(err))
        }; const handleDel=(id)=>{
               axios.delete(`http://localhost:3000/delete/${id}`)
               .then(()=>fetchTodos())
               .catch(err=>console.log(err)) } 
  return ( <div>
        <Create onAdd={fetchTodos}/>
        { todos.length===0?
            <h2>no data</h2>
             :
            todos.map((todo,index)=><div key={index}>{todo.task} <input type="text" placeholder='update' onChange={(e) =>
                setEditTexts((prev) => ({  ...prev,   [todo._id]: e.target.value,   }))}/>
        <button onClick={()=>handleUpdate(todo._id)}>update</button>
        <button onClick={()=>handleDel(todo._id)}>delete</button></div>
        ) }
         </div>
  )
}export default Home