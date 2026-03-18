import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import "./css/ManageTaskForm.css";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
function ManageTaskForm({ task }) {
  const navigate = useNavigate();
  const [originalTask, setOriginalTask] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assigned_to_id: "",
    deadline: "",
    priority: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await api.get("/manager");
        setEmployees(res.data);
      } catch (err) {
        alert("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (task) {
      setOriginalTask(task);
      setFormData(task);
    }
  }, [task]);

  if (loading) {
    return <p>Loading employees...</p>;
  }

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/manager/tasks/${task.id}`, {
        title: formData.title,
        description: formData.description,
        assigned_to_id: formData.assigned_to_id,
        deadline: formData.deadline,
        priority: formData.priority,
      });
      alert("Task updated successfully");
      setIsEditing(false);
    } catch (err) {
      alert("Failed to update task");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirmDelete) return;
    try {
      await api.delete(`/manager/tasks/${task.id}`);
      alert("Task deleted successfully");
      navigate("/ManagerHome");
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  return (
    <div className="manage-Task-container">
      <form onSubmit={handleUpdate} action="">
        <div className="form-group">
          <label htmlFor="">Title</label>
          <input
            value={formData.title}
            type="text"
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Description</label>
          <textarea
            value={formData.description}
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Assigned To</label>
          <select
            value={formData.assigned_to_id}
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, assigned_to_id: e.target.value })
            }
            name=""
            id=""
          >
            <option value="">None</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.full_name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="">Deadline</label>
          <input
            value={
              formData.deadline
            }
            type="date"
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, deadline: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Priority</label>
          <select
          disabled={!isEditing}
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
            <option value="">None</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {!isEditing && (
          <div className="buttons-container">
            <Button onClick={() => setIsEditing(true)} variant="primary">
              Edit Task
            </Button>
            <Button type="button" variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        )}

        {isEditing && (
          <div className="buttons-container">
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
            <Button
              onClick={() => {
                setFormData(originalTask);
                setIsEditing(false);
              }}
              variant="danger"
            >
              Cancel
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

export default ManageTaskForm;
