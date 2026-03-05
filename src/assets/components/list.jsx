import React, { useState } from 'react'
import { useTodo } from '../contexts/context'

function List({keyValue,value,msg}) {
    const {deleteTodo,complete} = useTodo()
    let [isChecked,setIsChecked] = useState(false)
    let [isEditable,setIsEditable] = useState(false)

    const handleChecked = () =>{
        setIsChecked(!isChecked)
    }

  return (
    <div key={keyValue} className={isChecked?'bg-gray-600':'bg-blue-400'}>
        <span className={`px-4 py-3 text-2xl font-bold  rounded-2xl flex justify-between 
            ${isChecked ? "line-through" : 'text-black'}`}>
            <div className='w-50 flex gap-5'>
                <input 
                checked={isChecked}
                onChange={handleChecked}
                type="checkbox"/>
                <div className='w-full object-fill '><div className='w-full' >{msg}</div></div> 
            </div>
            <button 
            onClick={()=>deleteTodo(value)}
            className='text-2xl font-bold hover:bg-blue-800 rounded'>❌</button>
        </span>
    </div>
  )
}

export default List