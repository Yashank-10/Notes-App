import { useState } from 'react'
import { Trash } from 'lucide-react';

const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')

const [tasks, setTasks] = useState([])


  const submithandller = (e) => {
    e.preventDefault()
    const copyTask = [...tasks]

    copyTask.push({title,details})

    setTasks(copyTask)
    
    setTitle('')
    setDetails('')
  }

  const deleteNote =(idx) => {
    const copyTask = [...tasks]
    copyTask.splice(idx,1)
    setTasks(copyTask)    
  }
  return (
    <div className='h-screen lg:flex bg-gray-900 text-white'>
      
      <form onSubmit={(e) => 
        {submithandller(e)
        }}
         className='flex flex-col lg:w-1/2 gap-5 items-start p-10'>
          <h1 className='text-4xl font-bold'>Add Notes</h1>
  {/*INPUT FOR TOP BOX */}
        <input 
          type="text" 
          placeholder='Enter Task Heading'
          className='px-5 w-full py-2 font-medium border-2 rounded'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}

        />
  {/*INPUT FOR BOTTOM BOX */}
        <textarea 
          type='text'       
          placeholder='Enter Task Description'
          className='h-30 w-full px-5 py-2 font-medium border-2 rounded'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        />          
        <button 
         className='bg-white active:bg-gray-300 w-full text-black px-5 py-2 rounded'>
         Add Notes
        </button>
   
        </form>
        {/*Recent Notes wale boxes  */}
        <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        
        <div className='flex gap-5 flex-wrap mt-5 overflow-auto '>
          {tasks.map(function(elem,idx){
           
           return <div key={idx} className='h-52 w-40 relative rounded-xl break-words overflow-hidden text-blue-800 px-4 py-9 bg-white bg-cover'>
             
              <h2 onClick={() =>{
                deleteNote(idx)
              }} className='absolute  cursor-pointer active:scale-95 top-2.5 right-3 p-0.5 rounded-full text-xs'>
                <Trash /></h2>
             
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
             
              <p className='mt-2 leading-tight font-medium text-gray-700'>{elem.details}</p>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
