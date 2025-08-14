import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { addTask } from './utilities/actions'
import { Route, Routes } from 'react-router'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'

function App() {

  const tasks = useSelector(state => state.tasks)

  const dispatch = useDispatch()



  return (
    <div>
      <Routes>
        <Route index element={<TaskList tasks={tasks}/>} />
        <Route path='/add' element={<TaskForm tasks={tasks} dispatch={dispatch}/>} />
        <Route path='/edit/:id' element={<TaskForm tasks={tasks} dispatch={dispatch}/>} />
      </Routes>
    </div>
  )
}

export default App