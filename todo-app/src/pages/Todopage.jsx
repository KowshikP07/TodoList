import React, { useState } from 'react'

const Todopage = () => {
  const [todo, settodo] = useState("");
  const [task, settask] = useState([]);
  const showingtask = task.map((ta, index) => (<div className="task" key={index} >{ta.task}<div className='editanddel'><button className='del' onClick={() => handleDelete(index)}>delete</button><button className='del' onClick={() => handleDelete(index)}>edit</button></div></div>))
  function handlechange(e) {
    let val = e.target.value;
    settodo(val)
  }
  function handlesubmit() {
    settask(prev => [...prev, { "task": todo }])
    settodo("")
  }
  function handleDelete(ind) {
    console.log(ind);
    settask(prev => prev.filter((item, i) => i != ind));
    console.log("deleted")
  }

  return (
    <>
      <main>
        <div className="todo">
          <h1>Todo Application</h1>
          <div className="create">
            <input type="text" value={todo} onChange={handlechange} placeholder="Enter the task" />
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
