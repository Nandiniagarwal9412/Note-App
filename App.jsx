import  { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details,setDetails] = useState('')
  const [task, setTask] = useState([])
  const submitHandler=(e)=>{
    e.preventDefault();
    const copyTask=[...task];
    copyTask.push({title,details})
    setTask(copyTask)
   
    setTitle('')
    setDetails('')
  }
  const deleteNote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  return (
    <div className='h-screen lg:flex  bg-black text-white '>
      
    <form  onSubmit={(e)=>{
      submitHandler(e)
    }}className='flex items-start p-10 flex-col   gap-5  lg:w-1/2  '>
      <h1  className='text-4xl font-bold'> Add Notes</h1>
        <input
       type="text"
       value={title}
       onChange={(e)=>{
       setTitle(e.target.value)
       }}
       placeholder='Enter Notes Heading '
       className='px-5  w-full font-medium  py-2 border-2 outline-none  rounded out'
       />
      
      <textarea 
      value={details} 
      onChange={(e)=>{
      setDetails(e.target.value)
      }}
      className='px-5 h-32 w-full  font-medium   outline-none   py-2 border-2 rounded' placeholder=" Write Details Here...."name="" id=""></textarea>
      <button className='bg-white active:scale-95 h w-full  font- medium   text-black px-5 py-2  rounded'>Add Notes</button>
      
      
    </form>
    <div className='p-10 lg:w-1/2 lg:border-l-2'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
       {task.map(function(elem,idx){
        return <div key={idx}className='flex justify-between items-start flex-col relative h-52 w-40 text-black pt-9 pb-4 rounded-xl bg-cover py-8 px-4 bg-white bg-[url("https://imgs.search.brave.com/0Rf9sgH-EbFGluLmBlQMN98qNggmntOmSQHC_w0-VdI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTAv/NzkzLzg3My9zbWFs/bC9hLWxpbmVkLW5v/dGUtcGFwZXItY292/ZXJlZC13aXRoLXRy/YW5zcGFyZW50LXRh/cGUtb24tYS15ZWxs/b3ctYmFja2dyb3Vu/ZC13aXRoLWEtd2hp/dGUtY2hlY2tlcmVk/LXBhdHRlcm4tZnJl/ZS1wbmcucG5n")]'>
          <div>
          <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
          <p className='mt-2 text-xs leading-tight font-semibold text-gray-600'>{elem.details}</p>
          </div>
          <button onClick={()=>{
            deleteNote(idx)
          }}className='w-full rounded font-bold bg-red-400 py-1 text-xs   text-white cursor-pointer active:scale-95'> Delete</button>

        </div>

       })}
      </div>
    </div>
    </div>
  )
}

export default App
