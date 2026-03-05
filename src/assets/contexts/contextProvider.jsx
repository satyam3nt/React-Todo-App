import React, { useState } from "react";
import { MainContext } from "./context";


export const TodoProvider = ({children}) =>{
    const[id,setId] = useState(1)
    const [Todos,setTodo] = useState([])
    const updateId = () =>{
        setId(()=>id+1)
    }
    const addTodo = (todo) =>{
        updateId()
        return setTodo(()=>([...Todos,{id:id,msg:todo}]))
    }
    const deleteTodo = (id) =>{
        setTodo(()=>Todos.filter((Todo)=>Todo.id !== id))
    }

    return(
        <MainContext value={{Todos,addTodo,deleteTodo}}>
            {children}
        </MainContext>
    )
}