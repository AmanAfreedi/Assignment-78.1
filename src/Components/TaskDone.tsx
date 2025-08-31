import  { useContext, useEffect } from 'react'
import { taskContext, type Task} from '../App'

const TaskDone = () => {
    const context=useContext(taskContext);
    
    if(!context){
        console.log("error in context");
        return;
    }
    const {tasks , settasks}=context;
    let completedtasks:Task[]=tasks.filter((task)=>task.isDone==true)
    useEffect(()=>{
        completedtasks =tasks.filter((task)=>task.isDone==true)
    },[tasks])
    console.log("Completed Tasks",completedtasks)
    
  return (
    <>
        <div className='ml-3 md:ml-28'>
            <h1 className='text-md font-semibold mb-3 mt-2'>Things Done</h1>
            {completedtasks.map((Task)=>{
                return <div>
                    <input className='mr-2 accent-yellow-500' type="checkbox" name={Task.task} checked={Task.isDone} onChange={()=>{
                        const newTasks:Task[]=[...tasks];
                        newTasks[Task.id].isDone=false;
                        settasks(newTasks);
                    }}/>
                    <label id={Task.task} htmlFor={Task.task}>{Task.task}</label>
                </div>
            })}
        
        </div>

        </>
  )
}

export default TaskDone
