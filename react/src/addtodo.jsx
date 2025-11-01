import { useNavigate } from 'react-router-dom';
import {useAddnewtodosMutation} from './todo.js'
import { useState } from 'react'

export function Addnewtodo(){
    const navigate=useNavigate()
    let [addnewtodo,{data}] = useAddnewtodosMutation()
    let [newtodo,setNewtodo] = useState({
        title:"",
        status:"",
        category:""
    });

    function addtodo(){
        addnewtodo(newtodo).then(()=>{
             navigate("/")
        })
       
    }

    return(
        <div>
            <form onSubmit={addtodo}>
                <input type="text" name="title" placeholder="title" onChange={(e) => setNewtodo({...newtodo,title:e.target.value})} />
                <input type="text" name="status" placeholder="status" onChange={(e) => setNewtodo({...newtodo,status:e.target.value})}/>
                <input type="text" name="category" placeholder="category" onChange={(e) => setNewtodo({...newtodo,category:e.target.value})}/>
                <button type="submit">submit</button>
            </form>
        </div>
    )
}
