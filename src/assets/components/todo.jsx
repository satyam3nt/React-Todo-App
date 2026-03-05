import React, { useContext, useState } from 'react'
import { MainContext, useTodo} from '../contexts/context'
import List from './list'

function Todo() {
  // const {Todos,addTodo} = useTodo()
  const {Todos,addTodo} = useTodo()
  const [Input,setInput] = useState("")

  function addInput(){
    if(Input.trim() === "") return
    addTodo(Input)
    setInput("")
  }


  
  return (
    <>
      <div className="w-screen bg-slate-800 flex items-center flex-col h-screen">
        <div className="p-20 flex flex-col gap-5">
          <h1 className='font-bold text-5xl text-blue-500 shadow-blue-700 py-10'>React Todo App</h1>
          <div>
              <input 
              value={Input}
              onChange={(e)=>(
                setInput(e.target.value)
              )}
              className='text-xl rounded-bl-2xl rounded-tl-2xl font-bold w-[70%] bg-white border-b-black  shadow-blue-900 p-2' type="text" />
              <button
              className='rounded-tr-2xl rounded-br-2xl p-2 text-xl bg-blue-300 text-indigo-500 font-bold'
              onClick={()=>addInput()}
              >Add</button>
          </div>
            {Todos.map((item)=>{
              return <List key={item.id} value={item.id} msg={item.msg}/>
            })}
        </div>
      </div>
    </>
  )
}

export default Todo