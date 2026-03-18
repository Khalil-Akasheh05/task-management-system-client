import { Link } from "react-router-dom";
import "./css/AddTask.css";
import { use } from "react";
import AddTaskForm from "../../Components/Manager/AddTaskForm";
function AddTask() {
  return (
    <div className="add-task-page">
      <div className="add-task-header">
        <h1>Create New Task</h1>
        <Link to="/ManagerHome">
          <p>&lt; Go To Home Page</p>
        </Link>
      </div>
      <AddTaskForm/>
    </div>
  );
}

export default AddTask;
