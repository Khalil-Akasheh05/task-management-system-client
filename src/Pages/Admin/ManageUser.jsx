import "./css/ManageUser.css";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import ManageUserForm from "../../Components/Admin/ManageUserForm";
import { useEffect, useState } from "react";
import api from "../../api/axios";
function ManageUser() {
  const {id} = useParams();
  const [user, setUser] = useState(null)
  const [loading, setLoading] =useState(true)
  
  useEffect(()=>{
    const fetchUser = async () =>{
      try{
        const res = await api.get(`/admin/${id}`);
        setUser(res.data);
      } catch(err){
        alert("User not found")
      } finally{
        setLoading(false)
      }
    }
    fetchUser();
  }, [id])

  if(loading){
    return <p>Loading user...</p>
  }
  return (
    <div className="manage-user-page">
      <div className="manage-user-header">
        <h2>Manage User</h2>
        <Link to="/AdminHome"><p>&lt; Go To Home Page</p></Link>
      </div>
      <ManageUserForm user={user}/>
    </div>
  );
}

export default ManageUser;
