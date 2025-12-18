import React, { useState } from 'react'

const Todopage = () => {
  const [todo,settodo]=useState("");
  const [task,settask]=useState([]);
  const showingtask=task.map((ta,index)=>(<div className="task">{ta.task}</div>))
  function handlechange(e){
    let val=e.target.value;
    settodo(val)
  }
  function handlesubmit(){
    settask(prev=>[...prev,{"task":todo}])
    settodo("")
  }

  return (
    <>
    <main>
      <div className="todo">
        <h1>Todo Application</h1>
        <div className="create">
          <input type="text" value={todo} onChange={handlechange}/>
          <button onClick={handlesubmit}>Add</button>
        </div>
        <div className="result">
          {showingtask}
        </div>
      </div>
    </main>
    </>
  )
}

export default Todopage
