import UsersTable from "../../Components/Admin/UsersTable";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/AdminHome.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api/axios";
function AdminHome() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/admin");
        setUsers(res.data);
      } catch (err) {
        alert("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const managers = users.filter((user) => user.role === "manager");
  const employees = users.filter((user) => user.role === "employee");

  if(loading){
    return <p>Loading users...</p>
  }

  const loggedInUser = JSON.parse(localStorage.getItem("user"))

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h2>Welcome, {loggedInUser?.full_name}</h2>
        <Button
          onClick={() => navigate("/AddUser")}
          variant="primary"
          className="add-user-btn"
        >
          Add User
        </Button>
      </div>
      <div className="users-container">
        <UsersTable title="Managers List" users={managers} />
        <UsersTable title="Employees List" users={employees} />
      </div>
    </div>
  );
}

export default AdminHome;
