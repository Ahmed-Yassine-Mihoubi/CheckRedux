import React from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router'
import { changeStatus, deleteTask } from '../utilities/actions'

const Task = ({task}) => {

    const dispatch = useDispatch()
    
    const handleDelete = ()=>{
        dispatch(deleteTask(task.id))
    }
    const handleStatusChange = ()=>{
        dispatch(changeStatus(task.id))
    }



  return (
    <div className={`flex flex-row p-6 rounded-xl border ${task.isDone ? 'bg-green-200' : 'bg-red-200'} hover:translate-x-5 `}>
        <p className='text-2xl font-bold'>{task.title}</p>
        <p className='text-md text-gray-700'>{task.description}</p>
        <div className='flex w-full justify-around'>
            <Link to={`/edit/${task.id}`} className='text-xl p-2 rounded-full border bg-blue-400'>Edit</Link>
            <button onClick={handleDelete} className='text-xl p-2 rounded-full border bg-red-400'>Del</button>
            <button onClick={handleStatusChange} className='text-xl p-2 rounded-full border bg-green-400'>CS</button>
        </div>
    </div>
  )
}

export default Task