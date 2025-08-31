import { createContext, useState } from 'react'
import Navbar from './Components/Navbar'
import IncompletedTasks from './Components/IncompletedTasks'
import TaskDone from './Components/TaskDone'
export type Task = {
  id: number;
  task: string;
  isDone: boolean; // ✅ Using your property name 'isDone'
}

export type TaskContextType = {
  tasks: Task[];
  settasks: (tasks: Task[]) => void;
  count: number;
  setCount: (count: number) => void;
}
export const taskContext = createContext<TaskContextType|undefined>(undefined);
const App = () => {
  const [count , setCount] = useState(3);
  const [tasks , settasks] = useState([{id:0,task:"Clean my computer",isDone:false},{id:1,task:"Buy a keyboard",isDone:false},{id:2,task:"Write an article about @xstate/test",isDone:true}])
  const contextData:TaskContextType=  {count , settasks , setCount , tasks}
  function handleClick(){
    const task1 : Task={id:count,task:"Todo created by another user",isDone:true}
    settasks([...tasks,task1]);
    setCount(count+1);
  }
  return (
    <div>
      <taskContext.Provider value={contextData}>
      <Navbar/>
      <div className='flex w-6xl mx-3 md:mx-28 mt-10 justify-between '>
        <h1 className='text-3xl font-bold'>Things to get done</h1>
        <button onClick={handleClick} className='text-white rounded bg-yellow-500 px-3 py-2 text-center '>Refresh</button>
      </div>
      <IncompletedTasks/>
      <TaskDone/>
      </taskContext.Provider>
    </div>
  )
}

export default App
