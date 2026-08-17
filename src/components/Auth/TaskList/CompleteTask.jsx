import React from 'react'

const completeTask = ({data}) => {
  return (
    <div>
      <div className='flex-shrink-0 h-full p-5 w-[300px] bg-blue-400 rounded-xl'>
            <div className = 'flex justify-between items-center'>
                <h3 className = 'bg-red-500 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className = 'text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className = 'mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className = 'text-sm mt-2'>{data.taskDescription}</p>
            <div className = 'flex justify-between mt-2'>
              <button className = 'bg-red-500 py-1 px-2 text-sm w-full rounded'>Completed Task</button>
            </div>
        </div>
    </div>
  )
}

export default completeTask
