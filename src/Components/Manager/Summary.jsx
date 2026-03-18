import "./css/Summary.css";
import {useState, useEffect} from "react";
import api from "../../api/axios";
function Summary(){
  const [stats, setStats] = useState({})
  const loggedInUser = JSON.parse(localStorage.getItem("user"))
  useEffect(()=>{
     const fetchStats = async () =>{
      try{
        const res = await api.get(`/manager/${loggedInUser.id}/stats`)
        setStats(res.data)
      } catch{
        alert("Failed to load progress")
      }
    }
    fetchStats();
  }, [])
    return(
        <div className="summary">
          <h3>Summary</h3>
        <ul>
          <li>
            <p>Total Tasks: {stats.total_tasks}</p>
          </li>
          <li>
            <p>Pending Tasks: {stats.pending_tasks}</p>
          </li>
          <li>
            <p>In Progress Tasks: {stats.in_progress_tasks}</p>
          </li>
          <li>
            <p>Completed Tasks: {stats.completed_tasks}</p>
          </li>
          <li>
            <p>Overdue Tasks: {stats.overdue_tasks}</p>
          </li>
          <li>
            <p>Completion: {stats.progress_percentage}%</p>
          </li>
        </ul>
      </div>
    )
}

export default Summary;