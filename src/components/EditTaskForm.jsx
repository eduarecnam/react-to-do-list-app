import { Check } from "lucide-react";
import { useState } from "react";

const EditTaskForm = ({ task, setEditingTaskId, updateTask }) => {
    const [editText, setEditText] = useState(task.text);
    const [editPriority, setEditPriority] = useState(task.priority);

    const saveEdit = () => {
      if(editText.trim()) {
        //Call  updateTask passed down from App
        updateTask({taskId: task.id, editText, editPriority});

        //Update editingTaskId state to null
        setEditingTaskId(null);
      }
    };
    return ( 
      <>
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          placeholder="Edit task..."
          style={{
            padding: "5px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            flexGrow: 1,
          }}
        />
        <input
          type="number"
          value={editPriority}
          onChange={(e) => setEditPriority(parseInt(e.target.value) || 1)}
          min="1"
          placeholder="priority #"
          style={{
            padding: "5px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            width: "4rem",
          }}
          
        />

        <button
          onClick={saveEdit}
          style={{
            borderRadius: "50px",
            backgroundColor: "#28a745",
            color: "white",
            padding: "10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          <Check size={16} />
        </button>


      </>
    );
};
 
export default EditTaskForm;