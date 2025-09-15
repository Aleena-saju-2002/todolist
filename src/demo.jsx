import {useState} from "react"

function Demo({back}){
  const [data,setData] = useState(0)
  const val = 30
  function fun(){
    back(val)
  }
  fun()
  return(
  
    <div>
      <h1>{data}</h1>
      <button onClick={()=>{setData(data+1)}}>+</button>
      <button onClick={()=>{setData(data-1)}}>-</button>
    </div>
  )
}


export default Demo