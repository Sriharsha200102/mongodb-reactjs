import {useEdittodobyIdMutation,useGettodobyIdQuery} from './todo.js'
import { useState,useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export function Updatetodo(){
    const { id } = useParams()
    
    let navigate = useNavigate()

    const { data, isLoading, isError } = useGettodobyIdQuery(id)

    const [edittodo] =useEdittodobyIdMutation()

    const [formData, setFormData] = useState({
            title: '',
            status: '',
            category: ''})

    useEffect(() => {
    if (data) {
      setFormData({
        title: data.title || '',
        status: data.status || '',
        category: data.category || ''})
    }}, [data])

    console.log(id)

    function handleChange(e){
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e) {
    e.preventDefault()
    try {
      await edittodo({ id, ...formData })
      alert('Todo updated successfully!')
      navigate('/') // go back home
    } catch (error) {
      console.error('Error updating todo:', error)
      alert('Failed to update todo')
    }
  }
    return(
        <div>
            updating todo {id}
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" value={formData.title} placeholder='Title' onChange={handleChange}/>
                <input type="text" name="status" value={formData.status} placeholder='Status' onChange={handleChange}/>
                <input type="text" name="category" value={formData.category} placeholder='Category' onChange={handleChange}/>
                <button type='Submit'>Update</button>
            </form>
        </div>
    )
}
