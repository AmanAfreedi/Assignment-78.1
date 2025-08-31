import  { useContext, useEffect, useState } from 'react'
import { taskContext, type Task } from '../App';

const IncompletedTasks = () => {
  const [classname ,setclassname]=useState("hidden md:mr-28 pt-4 shadow-lg h-44 mt-3 rounded-3xl");
  const [newTask , setNewTask]= useState<Task>();
  const context = useContext(taskContext);
  if (!context) {
    console.log("error in context");
    return;
  }
  console.log(context)
  const { count, setCount, tasks, settasks } = context;
  let incompletedTasks: Task[] = tasks.filter((task) => task.isDone == false);
  useEffect(() => {
    incompletedTasks = tasks.filter((task) => task.isDone == false)
  }, [tasks])
  console.log("Incompleted ", incompletedTasks)
  function handleAddtodo(){
    setclassname('md:mr-28 pt-4 shadow-lg h-44 mt-3 rounded-3xl');
  }
  function handleCancel(){
    setclassname('hidden md:mr-28 pt-4 shadow-lg h-44 mt-3 rounded-3xl');
  }
  function handleSave(){
     if (!newTask) return;
     if(newTask.task.length==0)return;
    const updatedTasks: Task[] = [...tasks, newTask];
    settasks(updatedTasks);
    setCount(count + 1);
    setclassname('hidden md:mr-28 pt-4 shadow-lg h-44 mt-3 rounded-3xl');
    console.log(updatedTasks)
    setNewTask(undefined);
    
  }

  return (

    <div className='ml-3 md:ml-28'>
      <h1 className='text-md font-semibold mb-3 mt-2'>Things to be Done</h1>
      {incompletedTasks.map((Task) => {
        return <div>
          <input className='mr-2 accent-yellow-500' type="checkbox" name={Task.task} checked={Task.isDone} onChange={() => {
            const newTasks: Task[] = [...tasks];
            newTasks[Task.id].isDone = true;
            settasks(newTasks);
          }} />
          <label id={Task.task} htmlFor={Task.task}>{Task.task}</label>
        </div>
      })}
      <button onClick={handleAddtodo}  className='text-white rounded-full bg-yellow-500 px-4 py-1 text-center mt-4 '>+ Add a todo</button>
      <div className={classname} >
        <h1 className='mx-10 text-lg font-semibold '>Create a todo</h1>
        <input value={newTask?.task|| ""}  onChange={(event)=>{
          const Task:Task={id:count,task:event.target.value,isDone:false}
          setNewTask(Task);
          
        }}  className='border rounded-lg  border-yellow-500/50 mx-10 mt-4 pl-4 w-72 py-2' type="text" placeholder='Write an article about XState' />
        <div className='flex gap-2 mx-10 mt-4 '>
          <button onClick={handleSave} className='text-white rounded bg-yellow-500 px-3 py-2 text-center '>Save</button>
          <button onClick={handleCancel}  className='border  rounded bg-white px-3 py-2 text-center '>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default IncompletedTasks
