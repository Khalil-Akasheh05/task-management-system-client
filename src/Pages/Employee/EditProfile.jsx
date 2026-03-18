import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/EditProfile.css";
import { Link } from "react-router-dom";
import ProfileInfo from "../../Components/Employee/ProfileInfo";

function EditProfile() {
  return (
    <div className="edit-profile-page">
      <div className="edit-profile-header">
        <h2>Edit Profile</h2>
        <Link to="/EmployeeHome">
          <p>&lt; Go To Home Page</p>
        </Link>
      </div>

      <ProfileInfo />
    </div>
  );
}

export default EditProfile;