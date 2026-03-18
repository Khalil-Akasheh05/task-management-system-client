import "./css/AdminNavbar.css"
import {Link} from "react-router-dom"
function AdminNavbar(){
    return(
        <nav className="admin-navbar">
            <ul>
                <Link to="/adminHome"><li className="nav-title">Task Management System</li></Link>
                <Link to="/"><li className="nav-logout">Logout</li></Link>
            </ul>
        </nav>
    )
}

export default AdminNavbar;