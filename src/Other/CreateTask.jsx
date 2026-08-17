import React, {useState} from 'react'
import NewTask from '../components/Auth/TaskList/NewTask'
import FailedTask from '../components/Auth/TaskList/FailedTask'
import completeTask from '../components/Auth/TaskList/CompleteTask'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) =>{
        e.preventDefault()

        setNewTask({taskTitle, taskDescription, taskDate, category, active:false, newTask:true, failed:true, completed:false})
        
           
        userData.forEach(function (elem) {
            if(assignTo == elem.firstName){
                elem.tasks.push(newTask)   
                elem.taskCount.newTask = elem.taskCount.newTask + 1                          
            }        
        })
        setUserData(userData)
        console.log(userData);
             
        setTaskTitle('')
        setCategory('')
        setAssignTo('')
        setTaskDate('')
        setTaskDescription('')
    }

  return (
    <div className = 'p-5 bg-[#1C1C1C] mt-7 rounded'>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className = 'flex flex-wrap w-full items-start justify-between '>
            <div className='w-1/2'>
                <div>
                    <h3 className ='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                    <input
                    value={taskTitle} onChange={(e)=>{
                    setTaskTitle(e.target.value)
                    }}
                    type="text" placeholder="Make a UI design" className ='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'/>
                    </div>
                <div>
                    <h3 className ='text-sm text-gray-300 mb-0.5'>Date</h3>
                    <input
                    value={taskDate} onChange={(e)=>{
                    setTaskDate(e.target.value)
                    }}
                    type="date" className ='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'/>
                </div>
                <div>
                    <h3 className ='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                    <input
                    value={assignTo} onChange={(e)=>{
                    setAssignTo(e.target.value)
                    }}
                    type="text" placeholder="Employee name" className ='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'/>
                </div>
                <div>
                    <h3 className ='text-sm text-gray-300 mb-0.5'>Category</h3>
                    <input
                    value={category} onChange={(e)=>{
                    setCategory(e.target.value)
                    }}
                    type="text" placeholder ="design, dev, etc." className ='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'/>
                </div>
            </div>
           
            <div className='w-2/5 flex flex-col items-start'>
                <h3 className ='text-sm text-gray-300 mb-0.5'>Description</h3>
                <textarea 
                value={taskDescription} onChange={(e)=>{
                setTaskDescription(e.target.value)
                }}
                name="" id="" cols="30" rows="10" className = 'w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'></textarea>
                <button className = 'bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>            
            </div>                        
        </form>
     </div>
  )
}

export default CreateTask

