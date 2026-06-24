import React from 'react'
import { useState } from 'react'


  const App = () => {
     const[weight , setWeight]= useState('')
  const[height , setHeight] = useState('')
  const [bmi , setBmi]= useState(null)
  const [status , setStatus]= useState('')

  const calculator = () => {
  const heightInMeters = height / 100;
  const result = weight / (heightInMeters * heightInMeters);
  setBmi(result.toFixed(2));
if(result< 18.5){
  setStatus('Underweight')
}else if(result< 25){
  setStatus('Normal weight')
}else{
  setStatus('Overweight')
}
};
  return (
   <div className="flex  items-center justify-center h-screen bg-gradient-to-br from-slate-100 to-blue-100">
<div className='bg-white p-8 rounded-2xl shadow-2xl w-96 flex flex-col items-center gap-4'>
  <h1 className='text-3xl font-extrabold text-blue-700 drop-shadow-md'> BMI Calculator</h1>
  <input
    className='bg-white border border-gray-300 rounded-lg px-4 py-3 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500'
    type="number"
    value={weight}
    onChange={(e)=>setWeight(e.target.value)}
    placeholder="Weight (kg)"
  />

  <input
    className='bg-white border border-gray-300 rounded-lg px-4 py-3 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500'
    type="number"
    value={height}
    onChange={(e)=>setHeight(e.target.value)}
    placeholder="Height (cm)"
  />

  <button
    className='bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200'
    onClick={calculator}
  >
    Calculate BMI
  </button>

  <p className='text-xl font-bold text-gray-800'>
    Your BMI: {bmi}
  </p>
  <p className='text-lg font-semibold text-gray-600'>
    Status: {status}
  </p>
</div>
      </div>
    
  )
}

export default App