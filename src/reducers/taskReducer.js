import { updateLocalStorage } from '../utils/localStorageUtils';

//This is the reducer function tha handles all state changes for the task list
export const taskReducer = (state, action) => {

    //we'll store the new version of the tasklist here
    let updatedTasks;

    //Decide what to do based on the action type
    switch (action.type) {
        //create a new array with the current tasks plus thenew one from action.payload
        case "ADD":
            updatedTasks = [...state, action.payload];
            break;

        //if the action is to remove a task
        case "REMOVE":
            updatedTasks = state.filter((task) => task.id !== action.payload);
            break;

        // if the action is to update a task's text or priority
        case "UPDATE":
            updatedTasks = state.map((task) =>
                task.id === action.payload.taskId
                    ? { ...task, text: action.payload.editText, priority: action.payload.editPriority }
                    : task
            );
            break;

        //if the action is to toggle a task's done status
        case "TOGGLE_DONE":
            updatedTasks = state.map((task) =>
                task.id === action.payload ? { ...task, done: !task.done } : task
            );
            break;

        //if the action is to sort tasks by priority
        case "SORT":
            updatedTasks = [...state]
            .sort((a, b) => a.priority - b.priority);
            break;
            
        //If no matching actino type is found, just return the current state
        default:
            updatedTasks = state;
    }

    updateLocalStorage(updatedTasks);
    
    return updatedTasks;

}
