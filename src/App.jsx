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
        priority: 4,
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
  
  const [showOnlyIncomplete, setShowOnlyIncomplete] = useState(false);

  const addTask = (newTask) => {
    const updatedTasks = [...tasks, newTask];
    setTask(updatedTasks);
  }

  const sortTasks = () => {
    const sortedTasks = [...tasks]
      .sort((a, b) => a.priority - b.priority);
    setTask(sortedTasks);
  }

  const toggleTaskDone = (id) => {
    const updatedTasks = tasks.map((task) => 
      task.id === id ? { ...task, done: !task.done } : task
    );
    setTask(updatedTasks);
  };

  const removeTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTask(updatedTasks);
  };

  const updateTask = ({taskId, editText, editPriority}) => {
    const updatedTasks = tasks.map((task) => 
      task.id === taskId ?
        {...task, text: editText, priority: editPriority} 
        : task
    );
    setTask(updatedTasks);
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        maxWidth: "800px",
        margin: "auto",
      }}>
        <h2 style={{ textAlign: "center" }}> To Do List </h2>
        <TaskForm addTask={addTask} />
        <TaskConstrols
          showOnlyIncomplete={showOnlyIncomplete}
          setShowOnlyIncomplete={setShowOnlyIncomplete}
          sortTasks={sortTasks}
        />
        <TaskList 
          tasks={tasks}
          showOnlyIncomplete={showOnlyIncomplete}
          toggleTaskDone={toggleTaskDone}
          removeTask={removeTask}
          updateTask={updateTask}
        />
    </div>
  )
}

export default App


