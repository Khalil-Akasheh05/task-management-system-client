import "./css/Home.css";
import TasksList from "../../Components/Employee/TasksList";
import { useState, useEffect } from "react";
import api from "../../api/axios";
function Home() {
  const [progressValue, setProgressValue] = useState(0)
  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

   const fetchProgress = async () =>{
      try{
        const res = await api.get(`/employee/${loggedInUser.id}/stats`)
        setProgressValue(res.data.progress_percentage)
      } catch(err){
        alert("Failed to load progress")
      }
    }
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get(`/employee/${loggedInUser.id}/tasks`);
        setTasks(res.data);
      } catch (err) {
        alert("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };

     if (loggedInUser?.id) {
        fetchTasks();
        fetchProgress();
      }
  }, [loggedInUser?.id]);

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div className="employee-page">
      <div className="employee-header">
        <h2>Welcome, {loggedInUser?.full_name}</h2>

        <div className="employee-progress">
          <p>My Progress</p>
          <progress value={progressValue} max={100}></progress>
          <p>{progressValue}%</p>
        </div>
      </div>

      <TasksList tasks={tasks} setTasks={setTasks} refreshProgress={fetchProgress}/>
    </div>
  );
}

export default Home;
