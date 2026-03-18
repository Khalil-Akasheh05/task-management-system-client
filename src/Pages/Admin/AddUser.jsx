import "./css/AddUser.css";
import { Link } from "react-router-dom";
import AddUserForm from "../../Components/Admin/AddUserForm";
function AddUser() {
  return (
    <div className="add-user-page">
      <div className="add-user-header">
        <h2>Add New User</h2>
        <Link to="/AdminHome"><p>&lt; Go To Home Page</p></Link>
      </div>
      <AddUserForm/>
    </div>
  );
}

export default AddUser;
