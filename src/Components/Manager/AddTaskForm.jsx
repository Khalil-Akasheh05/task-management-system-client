import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import "./css/AddTaskForm.css";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
function AddTaskForm() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const loggedInUser = JSON.parse(localStorage.getItem("user"))
  const [task, setTask] = useState({
    title: "",
    description: "",
    assigned_to_id: "",
    deadline: "",
    priority: "",
  });
  useEffect(()=>{
    const fetchEmployees = async () =>{
      try{
        const res = await api.get("/manager/")
        setEmployees(res.data)
      } catch(err){
        alert("Failed to load employees")
      } finally{
        setLoading(false)
      }
    }
    fetchEmployees();
  }, [])

  if(loading){
    return <p>Loading employees...</p>
  }

  const handleSubmit = async (e) =>{
    e.preventDefault()
    try{ await api.post(`/manager/${loggedInUser.id}`, {
      title: task.title,
      description: task.description,
      assigned_to_id: task.assigned_to_id || null,
      deadline: task.deadline,
      priority: task.priority,
      assigned_by_id: loggedInUser.id,
    })
    setTask({
      title: "",
      description: "",
      assigned_to_id: "",
      deadline: "",
      priority: "",
    })
    alert("Task added successfully")
    navigate("/ManagerHome")
  } catch(err){
    const message = err.response?.data?.error || "Failed to add task"
    alert(message)
  }
  }

  return (
    <div className="add-task-container">
      <form onSubmit={handleSubmit} action="">
        <div className="form-group">
          <label htmlFor="">Title</label>
          <input
            value={task.title}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
            type="text"
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Description</label>
          <textarea
            value={task.description}
            onChange={(e) => setTask({ ...task, description: e.target.value })}
            type="email"
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Assign To</label>
          <select
            value={task.assigned_to_id}
            onChange={(e) => setTask({ ...task, assigned_to_id: e.target.value })}
            name=""
            id=""
          >
            <option value="">None</option>
            {employees.map((employee)=>(
               <option key={employee.id} value={employee.id}>{employee.full_name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="">Deadline</label>
          <input
            value={task.deadline}
            onChange={(e) => setTask({ ...task, deadline: e.target.value })}
            type="date"
            name=""
            id=""
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Priority</label>
          <select
            value={task.priority}
            onChange={(e) => setTask({ ...task, priority: e.target.value })}>
            <option value="">None</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <Button type="submit" variant="primary">
          Save Task
        </Button>
      </form>
    </div>
  );
}

export default AddTaskForm;
