import { Link } from "react-router-dom";
import NotificationsList from "../NotificationsList";
import "./css/Navbar.css";
import { useState } from "react";
function EmployeeNavbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const handleLogout = () =>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
  return (
    <nav className="employee-navbar">
      <ul>
        <li>
          <Link to="/employeeHome">Task Management System</Link>
        </li>
          <li className="employee-navbar-right">
            <Link to="/EditProfile">Edit Profile</Link>
            <div className="notifications-wrapper">
              <i
                onClick={() => setShowNotifications(!showNotifications)}
                className="fa-regular fa-bell"
              ></i>
              {showNotifications && <NotificationsList role="Employee" />}
            </div>
            <Link to="/" onClick={handleLogout}>Logout</Link>
            </li>
      </ul>
    </nav>
  );
}

export default EmployeeNavbar;
