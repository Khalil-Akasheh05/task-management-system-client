import Button from "react-bootstrap/Button";
import "./css/TasksList.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Feedback from "./AddFeedback.jsx";
function TasksList({ tasks }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => {
          if (filter === "overdue") {
            return task.is_overdue === true;
          }
          if (filter === "pending" || filter === "in progress") {
            return task.status === filter && !task.is_overdue;
          }
          return task.status === filter;
        });

  return (
    <div className="tasks-wrapper">
      <div className="actions-container">
        <div className="filter-container">
          <label htmlFor="">Filter:</label>
          <select
            value={filter}
            name=""
            id=""
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="pending">Pending</option>
            <option value="in progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
        <div className="buttons-container">
          <Button onClick={() => navigate("/AddTask")} variant="primary">
            Add Task
          </Button>
          <Button onClick={() => navigate("/Report")} variant="primary">
            Generate Report
          </Button>
        </div>
      </div>
      <h2>Tasks List</h2>
      <table className="tasks-list">
        <thead>
          <tr>
            <th>Task Name</th>
            <th>Priority</th>
            <th>Assigned To</th>
            <th>Deadline</th>
            <th>Status</th>
            <th></th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.priority}</td>
              <td>{task.assigned_to_name}</td>
              <td>{new Date(task.deadline).toLocaleDateString()}</td>
              <td>{task.is_overdue ? "overdue" : task.status}</td>
              <td>
                <Button
                  disabled={task.status === "completed"}
                  onClick={() => navigate(`/ManageTask/${task.id}`)}
                  variant="primary"
                >
                  Edit
                </Button>
              </td>
              <td>
                <Button
                  disabled={
                    (task.status !== "completed" ? true : false) || !!task.feedback_message
                  }
                  onClick={() => {
                    setSelectedTask(task);
                    setShowFeedback(true);
                  }}
                  variant="primary"
                >
                  Add Feedback
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showFeedback && (
        <Feedback
          task={selectedTask}
          onClose={() => setShowFeedback(false)}
        />
      )}
    </div>
  );
}

export default TasksList;
