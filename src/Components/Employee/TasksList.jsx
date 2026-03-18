import { useState } from "react";
import Button from "react-bootstrap/Button";
import "./css/TasksList.css";
import ReviewFeedback from "./ReviewFeedback.jsx";
import api from "../../api/axios.js";
function EmployeeTasksList({ tasks, setTasks, refreshProgress }) {
  const [showFeedbackReview, setShowFeedbackReview] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.patch(`/employee/tasks/${taskId}`, {
        status: newStatus,
      });
      setTasks((prev)=>
      prev.map((task)=>
      task.id === taskId ? {...task, status: newStatus} : task))
      alert("Task status updated")
      refreshProgress()
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="tasks-list-container">
      <h5>Tasks List</h5>
      <table className="tasks-list">
        <thead>
          <tr>
            <th>Task Name</th>
            <th>Priority</th>
            <th>Assigned By</th>
            <th>Deadline</th>
            <th>Status</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.priority}</td>
              <td>{task.assigned_by_name}</td>
              <td>{new Date(task.deadline).toLocaleDateString()}</td>
              <td>
                <select
                disabled={task.status === "completed"}
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="in progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </td>
              <td>
                <Button
                  variant="primary"
                  disabled={!task.feedback_message}
                  onClick={() => {
                    setSelectedTask(task);
                    setShowFeedbackReview(true);
                  }}
                >
                  Review Feedback
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showFeedbackReview && (
        <ReviewFeedback
          task={selectedTask}
          onClose={() => {
            setSelectedTask(null);
            setShowFeedbackReview(false);
          }}
        />
      )}
    </div>
  );
}

export default EmployeeTasksList;
