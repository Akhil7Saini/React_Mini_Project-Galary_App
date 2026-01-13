import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from './components/Card.jsx'


const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=25`)
    setUserData(response.data)
    console.log(response.data)
  }

  useEffect(function() {
    getData()
  }, [index])

  let printUserData = <h3 className='text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'> LOADING... </h3>

  if(userData.length > 0){
    printUserData = userData.map(function(elem, idx){
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black flex flex-col text-white h-screen p-4'>
      {/* <button 
        className='bg-green-600 active:scale-95 active:bg-green-500 mb-3 px-5 py-2 rounded text-white'
        onClick={getData}>
          Get Data
      </button> */}

      <div className='h-1/12 flex justify-center items-center mb-3'>
        <h1 className='font-bold text-6xl text-white'>Gallery Valley</h1>
      </div>
      
      <div className='flex-1 overflow-y-auto hide-scrollbar my-4'>
        <div className='grid justify-items-center grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 px-5 gap-6 font-bold text-xl'>
          {printUserData}
        </div>
      </div>
      
      <div className='h-1/12 flex justify-center items-centre gap-10 mt-6'>
        <button 
          style={{opacity: index == 1 ? 0.5:1}}
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            console.log("prev btn clicked")
            if(index>1){
              setIndex(index-1)
              setUserData([])
            }
          }}>
            Prev
        </button>

        <h4 className='flex justify-center items-center font-bold'>Page - {index}</h4>

        <button 
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            console.log("next btn clicked")
            setUserData([])
            setIndex(index+1)
          }}>
            Next
        </button>
      </div>
      
    </div>
  )
}

export default App
