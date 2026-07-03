import React, { useState } from 'react'
import { getDatabase, ref, set, push } from "firebase/database";


const App = () => {
  const db = getDatabase();
  const [input, setInput] = useState("")
  

  const handleInput = (e) => {
    setInput(e.target.value)
  }

  const handleClick = () => {
     set(push(ref(db, 'todo1/')), {
    name: input
  });
    
  }

  return (
    <>
      <div>
        <input value={input} onChange={handleInput} type="text" />
        <button onClick={handleClick}>Add Todo</button>
       
      </div>

     

    </>
  )
}

export default App