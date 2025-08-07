
import './App.css';
import { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [task, setTask] = useState([]);
  const handleSubmit = () => {
    console.log(input, 'input')
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false
    }
    setTask([...task, newTask]);
    setInput('')
  }

  const handleComplete = (id) => {
    setTask(task.map(ele => ele.id === id ? { ...ele, completed: !task.completed } : ele))
  }

  const handleDelete = (id) => {
    setTask(task.filter(ele => ele.id !== id))
  }
  console.log(task, 'task')
  return (
    <div className="App">
      <h1>Task Manager</h1>
      <div>
        <input type='text' value={input} onChange={(e) => setInput(e.target.value)}></input>
        <button onClick={handleSubmit}>Submit</button>
      </div>

      <div style={{ marginTop: "50px" }}>
        {/* <ul>
          {task.map(ele => {
            return(
              <li>
                <span>{ele.text}</span>
                <span onClick={toggleComplete}>completed</span>
              </li>
            )
          })}
        </ul> */}

        <table>
          <tr>
            <th>Id</th>
            <th>Text</th>
            <th>completed</th>
            <th>Action</th>
          </tr>

          {task.map(ele => {
            return (
              <tr>
                <td>{ele.id}</td>
                <td>{ele.text}</td>
                <td>{ele.completed ? 'Yes' : 'No'}</td>
                <td> {!ele.completed ? <button onClick={() => handleComplete(ele.id)}>Complete</button> : '--'} <button onClick={() => handleDelete(ele.id)}>Delete</button></td>
              </tr>
            )
          })}


        </table>

      </div>
    </div>
  );
}

export default App;
