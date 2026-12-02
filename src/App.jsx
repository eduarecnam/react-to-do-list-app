import { useReducer, useState } from 'react'
import TaskForm from './components/TaskForm';
import TaskConstrols from './components/TaskControls';
import TaskList from './components/TaskList';
import {taskReducer} from './reducers/taskReducer';
import {
  getStoredTasks,
  updateLocalStorage
} from './utils/localStorageUtils';
function App() {
  const [tasks, dispatch] = useReducer(taskReducer, getStoredTasks());
  const [showOnlyIncomplete, setShowOnlyIncomplete] = useState(false);

  const addTask = (newTask) => {
    dispatch({ type: "ADD", payload: newTask})
  }

  const sortTasks = () => {
    dispatch({ type: "SORT" });
  }

  const toggleTaskDone = (id) => {
    dispatch({ type: "TOGGLE_DONE", payload: id });
  };

  const removeTask = (id) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  const updateTask = ({taskId, editText, editPriority}) => {
      dispatch({ type: "UPDATE", payload: { taskId, editText, editPriority } }
    );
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


