import Analytics from "../../Components/Manager/Analytics";
import TasksList from "../../Components/Manager/TasksList";
import "./css/Home.css"
import api from "../../api/axios";
import { useState, useEffect } from "react";
function Home() {
  const [progressValue, setProgressValue] = useState(0);
  const [tasks, setTasks] = useState([])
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
    const fetchProgress = async () =>{
      try{
        const res = await api.get(`/manager/${loggedInUser.id}/stats`)
        setProgressValue(res.data.progress_percentage)
      } catch{
        alert("Failed to load progress")
      }
    }
    fetchTasks();
    fetchProgress();
  }, [loggedInUser?.id])

  if(loading){
    return <p>Loading tasks...</p>
  }

  return (
    <div className="home">
      <h1>Welcome, {loggedInUser.full_name}</h1>
      <Analytics />
      <div className="manager-progress">
        <p>Overall Completion</p>
        <div className="progress-row">
        <progress value={progressValue} max={100}></progress>
        <p className="progress-percent">{progressValue}%</p>
        </div>
      </div>
      <TasksList tasks={tasks} />
    </div>
  );
}

export default Home;
