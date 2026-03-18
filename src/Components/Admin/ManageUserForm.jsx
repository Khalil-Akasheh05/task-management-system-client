import Button from "react-bootstrap/Button";
import { useState } from "react";
import "./css/ManageUserForm.css";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
function ManageUserForm({user}) {
  const navigate = useNavigate();
  const [originalUser, setOriginalUser] = useState(user);
  const [formData, setFormData] = useState(user);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () =>{
    try{
      setLoading(true);

      const res = await api.put(`/admin/${user.id}`,{
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });

      setOriginalUser(res.data);
      setFormData(res.data);
      setIsEditing(false);
      alert("User updated successfully");
    } catch(err){
      alert("Failed to update user");
    } finally{
      setLoading(false);
    }
  }

  const handleDelete = async () =>{
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if(!confirmDelete) return;

    try{
      await api.delete(`/admin/${user.id}`);
      alert("User deleted successfully");
      navigate("/AdminHome")
    } catch(err){
      alert("Failed to delete user");
    }
  }
  return (
    <div className="manage-user-container">
      <form onSubmit={(e)=>e.preventDefault()} action="">
        <div className="form-group">
          <label htmlFor="">Full Name</label>
          <input
            value={formData.full_name}
            type="text"
            disabled={!isEditing}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Email</label>
          <input
            value={formData.email}
            type="email"
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Password</label>
          <input
            value={formData.password}
            type="text"
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label htmlFor="">Role</label>
          <select
            value={formData.role}
            name=""
            id=""
            disabled={!isEditing}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="employee">Employee</option>
          </select>
        </div>

        {!isEditing && (
          <div className="buttons-container">
            <Button onClick={() => setIsEditing(true)} variant="primary">
              Edit User
            </Button>
            <Button onClick={handleDelete} variant="danger">Delete</Button>
          </div>
        )}

        {isEditing && (
          <div className="buttons-container">
            <Button onClick={handleSave} variant="primary">Save Changes</Button>
            <Button
              onClick={() => {
                setFormData(originalUser);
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

export default ManageUserForm;
