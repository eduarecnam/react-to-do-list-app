import {useState} from "react";
import {Plus} from "lucide-react";
const TaskForm = ({addTask}) => {
    const [newTask, setNewTask] = useState("");
    const [newPriority, setNewPriority] = useState(1);

    const handleSubmit = (e) => {

        //Check if the input is not just whitespaces
        if (newTask.trim()) {
            //call the addTask function with anew task object
            addTask({
                id: Date.now(), //unique ID based on current timestamp
                text: newTask, // The task description entered by the user
                priority: newPriority, //user-defined priority (number)
                done: false, //new Task start as not completed
            });
            //clear the input filed after submitting 
            setNewTask(""); //Reset the text input to empty
            setNewPriority(1); //Reset the priority input to 1
        }
        

    };
    
    const inputStyle = {
        padding: "8px",
        borderRadius: "5px",
        border: "1px solid #ccc",
    };


    return (  
        <div>
            <div style={{display: "flex", gap: "10px" }}>
                <input
                    type="text"
                    placeholder="Add a new task..."
                    value = {newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    style={{
                        ...inputStyle,
                        flexGrow: 1,
                    }}
                />
                <input
                    type="number"
                    min="1"
                    placeholder="priority #"
                    value = {newPriority}
                    onChange={(e) => setNewPriority(parseInt(e.target.value) || 1)}
                    style={{
                        ...inputStyle,
                        width: "4rem",
                    }}
                />
            </div>
            <button
                onClick={handleSubmit}
                style={{
                    margin: "20px auto 0",
                    padding: "12px",
                    borderRadius: "50%",
                    border: "none",
                    backgroundColor: "#007bff",
                    color: "white",
                    cursor: "pointer",
                    display: "block",
                    alignItems: "center",
                    gap: "5px",
                }}
            >
                <Plus size={20} />
            </button>
        </div>
    );
};
 
export default TaskForm;