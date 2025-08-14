import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { addTask, editTask } from "../utilities/actions"

const TaskForm = ({tasks, dispatch}) => {

    const { id } = useParams()

    const nav = useNavigate()

    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')


    useEffect(()=>{
        if(id){
            const currTask = tasks.find(t => t.id == id)
            setDesc(currTask.description)
            setTitle(currTask.title)
        }
    },[id])
    const handleAdd = (e)=>{
        e.preventDefault()
        const newTask = {
            id: tasks.length == 0 ? 0 : tasks[tasks.length - 1].id + 1,
            title,
            description: desc,
            isDone: false
        }
        dispatch(addTask(newTask))
        nav('/')
    }

    const handleEdit = (e)=>{
        e.preventDefault()
        const updatedTask = {
            title,
            description: desc
        }
        dispatch(editTask(id, updatedTask))
        nav('/')
    }

    const handleSubmit = id ? handleEdit : handleAdd

    return (
        <div className="w-screen h-screen flex justify-center items-center">
            <form action="" className="w-fit flex flex-col gap-6 h-fit p-6 rounded-2xl bg-amber-400">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="title"
                    className="p-3 text-2xl bg-amber-200 rounded-2xl"
                />
                <input
                    type="text"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="description"
                    className="p-3 text-2xl  bg-amber-200 rounded-2xl" 
                />
                <input className="bg-amber-200 text-2xl p-3 rounded-2xl hover:bg-amber-300" onClick={handleSubmit} type="submit" value={id ? 'edit' : 'add' + ' task'} />
            </form>
        </div>
    )
}

export default TaskForm