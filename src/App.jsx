import { useState } from 'react'
import TaskForm from './components/TaskForm';
import TaskConstrols from './components/TaskControls';
import TaskList from './components/TaskList';
function App() {
  const [count, setCount] = useState(0)

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        maxWidth: "800px",
        margin: "auto",
      }}>
        <h2 style={{ textAlign: "center" }}> To Do List </h2>
        <TaskForm />
        <TaskConstrols />
        <TaskList />
    </div>
  )
}

export default App
