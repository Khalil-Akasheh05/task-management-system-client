import { Link, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import "./css/ManageTask.css";
import ManageTaskForm from "../../Components/Manager/ManageTaskForm";
import api from "../../api/axios";
import { useState, useEffect } from "react";
function ManageTask() {
  const navigate = useNavigate()
  const [task, setTask] = useState(null);
  const { taskId } = useParams();
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await api.get(`/manager/tasks/${taskId}`,{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }})
        setTask(res.data);
      } catch (err) {
        alert("Task not found");
        navigate("/ManagerHome")
      } finally{
        setLoading(false)
      }
    };
    fetchTask();
  }, [taskId]);
  if(loading){
    return <p>Loading task...</p>
  }
  return (
    <div className="manage-Task-page">
      <div className="manage-Task-header">
        <h2>Manage New Task</h2>
        <Link to="/ManagerHome">
          <p>&lt; Go To Home Page</p>
        </Link>
      </div>
      <ManageTaskForm task={task} />
    </div>
  );
}

export default ManageTask;
