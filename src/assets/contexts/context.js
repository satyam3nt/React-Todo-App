import React, { createContext, useContext, useState } from "react";

export const MainContext = createContext({
    Todos: [
        {id:1,msg:"hello react"}
    ],
    addTodo:()=>{},
    deleteTodo:()=>{},
    complete:false
})

export const useTodo =() =>{
    return useContext(MainContext)
}