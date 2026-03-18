import Button from "react-bootstrap/Button";
import "./css/AddUserForm.css";
import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
function AddUserForm() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "",
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin", {
        full_name: user.full_name,
        email: user.email,
        password: user.password,
        role: user.role,
      });
      setUser({
        full_name: "",
        email: "",
        password: "",
        role: "",
      });
      alert("User added successfully");
      navigate("/AdminHome");
    } catch (err) {
      alert("Failed to add user");
    }
  };
  return (
    <div className="add-user-container">
      <form onSubmit={handleSubmit} action="">
        <div className="form-group">
          <label htmlFor="">Full Name</label>
          <input
            required
            value={user.full_name}
            onChange={(e) => setUser({ ...user, full_name: e.target.value })}
            type="text"
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Email</label>
          <input
            required
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            type="email"
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Password</label>
          <input
            required
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            type="password"
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Role</label>
          <select
            required
            value={user.role}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
            name=""
            id=""
          >
            <option value="">None</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="employee">Employee</option>
          </select>
        </div>
        <Button type="submit" variant="primary">
          Save User
        </Button>
      </form>
    </div>
  );
}

export default AddUserForm;
