
import React , {useState} from 'react'
import './App.css'


function App() {
    const [count, setCount] = useState(0)
    const [color, setColor]= useState("green")
    const [input, setInput] = useState("")
    const [name, setName]= useState("john")

    function increament(){
      setCount(count+1)
    }
    function decreament(){
      setCount(count-1)
    
    }
    function reset(){
      setCount(count*0)
    }






  //javascript
  return (
    <div className="App" style={{backgroundColor:color}}>
      {/* html codes */}
  
    <h2>Your name is {input} {name}</h2>
     <input type="text" placeholder='Enter your name' onChange={(e)=>setInput(e.target.value)}/>
    <h1>Results: {count} {name}</h1>
    
   

    <button onClick={()=>setCount(count+1)}>increament</button>
  <button onClick={()=>setCount(count-1)}>decreament</button>
  <button onClick={()=>setCount(0)}>reset</button>
  <button onClick={()=>setName("Doe")}>Change Name</button>
 
 
  
    
    <button onClick={()=>setColor("red")}>Red</button>  
    <button onClick={()=>setColor("blue")}>Blue</button>
    <button onClick={()=>setColor("green")}>Green</button>
    <button onClick={()=>setColor("yellow")}>Yellow</button>
    <button onClick={()=>setColor("purple")}>Purple</button>
    <button onClick={()=>setColor("pink")}>Pink</button>
    <button onClick={()=>setColor("orange")}>Orange</button>
    <button onClick={()=>setColor("black")}>Black</button>



    

    
    
    



    </div>
  )
}

export default App