import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import {useGettodosQuery,useDeletetodobyIdMutation,useEdittodobyIdMutation} from './todo.js'
import { Addnewtodo } from './addtodo.jsx'

export function Todolist(){
    let {data,isLoading} = useGettodosQuery()
    const [deletetodo] = useDeletetodobyIdMutation()
    const navigate = useNavigate();
    // const [showForm,setShowForm]=useState(false)
    function deletetodobyid(id){
        deletetodo(id)
    }

    return(
        <div>
            <Addnewtodo></Addnewtodo>
            <ul>
                {data?.map((task) => (
                <li key={task._id}>{task.title}
                <button onClick={()=>deletetodobyid(task._id)}>Delete</button>
                <button onClick={() => navigate(`/updateTodo/${task._id}`)}>Edit</button>
                </li>
                ))}
            </ul>
        </div>
    )
}