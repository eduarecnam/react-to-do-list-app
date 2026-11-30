import { useState } from 'react'
import TaskForm from './components/TaskForm';
import TaskConstrols from './components/TaskControls';
import TaskList from './components/TaskList';
function App() {
  const [tasks, setTask] = useState(
    [
      {
        id: 1,
        text: "Buy groceries",
        priority: 1,
        done: false,
      },
      {
        id: 2,
        text: "Pick up dry cleaning",
        priority: 2,
        done: true,
      },
      {
        id: 3,
        text: "Pay electricity bill",
        priority: 3,
        done: false,
      },
    ]);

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
        <TaskList tasks={tasks}/>
    </div>
  )
}

export default App


