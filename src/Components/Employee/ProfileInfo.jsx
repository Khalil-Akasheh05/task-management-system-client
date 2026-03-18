import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useEffect } from "react";
import "./css/ProfileInfo.css";
import api from "../../api/axios";
function ProfileInfo() {

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    role: ""
  });
  const [loading, setLoading] = useState(true);
  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  useEffect(()=>{
    const fetchProfile = async ()=>{
      try{
        const res = await api.get(`/employee/${loggedInUser.id}`)
        setFormData({
          full_name: res.data.full_name,
          email: res.data.email,
          password: res.data.password,
          role: res.data.role
        })
      } catch(err){
        alert("Failed to load profile information");
      } finally{
        setLoading(false)
      }
    }
    if(loggedInUser?.id){
      fetchProfile();
    }
  }, [loggedInUser?.id])

  if(loading){
    return <p>Loading profile information...</p>
  }

  const handleUpdate = async (e) => {
    e.preventDefault();
    try{
      await api.put(`/employee/${loggedInUser.id}`, {
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password
      });

      const updatedUser = {
        ...loggedInUser,
        full_name: formData.full_name
      }

      localStorage.setItem("user", JSON.stringify(updatedUser))
      alert("Information updated successfully")
    } catch(err){
      alert("Failed to update information")
    }
  }

  return (
    <div className="edit-profile-container">
      <form onSubmit={handleUpdate}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            required
            value={formData.full_name}
            type="text"
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            required
            value={formData.email}
            type="email"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            required
            value={formData.password}
            type="password"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input required type="text" value={formData.role} disabled />
        </div>

        <div className="buttons-container">
          <Button type="submit" variant="primary">Save Changes</Button>
        </div>
      </form>
    </div>
  );
}

export default ProfileInfo;
