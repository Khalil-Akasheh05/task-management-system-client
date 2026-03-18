import Button from "react-bootstrap/Button";
import "./css/UsersTable.css";
import { useNavigate } from "react-router-dom";
function UsersTable({ title, users }) {
  const navigate = useNavigate()
  return (
    <section className="users-section">
      <h4>{title}</h4>
      <table className="users-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Password</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.full_name}</td>
              <td>{user.email}</td>
              <td>{user.password}</td>
              <td>
                <Button onClick={()=>navigate(`/ManageUser/${user.id}`)} variant="primary">Edit</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default UsersTable;
