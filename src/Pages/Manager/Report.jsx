import { Link } from "react-router-dom";
import "./css/Report.css";
import Summary from "../../Components/Manager/Summary";
import TasksBreakdown from "../../Components/Manager/TasksBreakdown";
import {useState, useEffect} from "react"
import api from "../../api/axios";
function Report() {
  const[tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const loggedInUser = JSON.parse(localStorage.getItem("user")) 
  useEffect(()=>{
    const fetchTasks = async () =>{
      try{
      const res = await api.get(`/manager/${loggedInUser.id}/tasks`)
      setTasks(res.data)
      } catch(err){
        alert("Failed to load tasks")
      } finally{
        setLoading(false)
      }
    }
    fetchTasks();
  }, [loggedInUser?.id])

  if(loading){
    return <p>Loading tasks...</p>
  }
  return (
    <div className="report-page">
      <h1>Tasks Report</h1>
      <div className="report-header">
        <Link to="/ManagerHome">
          <p>&lt; Go To Home Page</p>
        </Link>
      </div>
        <Summary/>
        <TasksBreakdown tasks={tasks}/>
    </div>
  );
}

export default Report;
