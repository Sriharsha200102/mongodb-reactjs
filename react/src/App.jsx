import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Todolist } from './Todos'
import {Addnewtodo} from './addtodo'
import { Updatetodo } from './Updatetodo'
import { Outlet } from "react-router-dom"
function App() {

  return (
    <div>
      <h1>Faang</h1>
      <Outlet></Outlet>
    </div>
  )
}

export default App
