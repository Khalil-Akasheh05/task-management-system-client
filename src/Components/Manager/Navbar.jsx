import { Link } from "react-router-dom";
import "./css/Navbar.css";
import NotificationsList from "../NotificationsList";
import { useState } from "react";
function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  return (
    <nav className="manager-navbar">
      <ul>
        <li>
          <Link to="/ManagerHome">Task Management System</Link>
        </li>
        <li>
            <div className="notifications-wrapper">
          <i
            onClick={() => setShowNotifications(!showNotifications)}
            className="fa-regular fa-bell"
          ></i>
          {showNotifications && <NotificationsList role="Manager"/>}
          </div>
          <Link to="/">Logout</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
