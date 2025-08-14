import { Link } from 'react-router'
import Task from './Task'

const TaskList = ({tasks}) => {
  return (
    <div className='flex flex-col justify-center items-center gap-6 p-6'>
        <Link to='/add'>Create New Task</Link>
        {
            tasks.map(task => (
                <Task task={task} />
            ))
        }
    </div>
  )
}

export default TaskList