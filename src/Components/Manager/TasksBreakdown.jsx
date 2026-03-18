import "./css/TasksBreakdown.css";
function TasksBreakdown({tasks}){
    return(
        <div className="tasks-breakdown">
        <h3>Tasks Breakdown</h3>
        <table>
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Assigned To</th>
              <th>Deadline</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={index}>
                <td>{task.title}</td>
                <td>{task.assigned_to_name}</td>
                <td>{task.deadline}</td>
                <td>{task.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
}

export default TasksBreakdown;