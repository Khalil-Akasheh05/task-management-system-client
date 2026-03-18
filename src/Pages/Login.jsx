import Button from "react-bootstrap/Button";
import "./Login.css"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios"
function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const handleLogin= async (e)=>{
    e.preventDefault();
    try{
      setLoading(true)
      setError("")

      const res = await api.post("/auth", {
        email,
        password,
      })

      const {token, user} = res.data

      localStorage.setItem("token", token)
      localStorage.setItem("user", JSON.stringify(user));

      if(user.role === "admin"){
        navigate("/AdminHome")
      }
      else if(user.role === "manager"){
        navigate("/ManagerHome")
      }
      else{
        navigate("/EmployeeHome")
      }
    } catch(err){
      setError("Invalid email or password")
    } finally{
      setLoading(false)
    }
  }
  return (
    <div className="login-page">
      <h1>Task Management System</h1>
      <div className="login-container">
        <h2>Login</h2>
          <form onSubmit={handleLogin} action="">
            <div className="form-group">
              <label htmlFor="">Email</label>
              <div className="input-wrapper">
                <input required value={email} type="email" onChange={(e)=>setEmail(e.target.value)}/>
                <i className="fa-solid fa-user"></i>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="">Password</label>
              <div className="input-wrapper">
                <input required value={password} type="password" onChange={(e)=>setPassword(e.target.value)}/>
                <i className="fa-solid fa-lock"></i>
              </div>
            </div>
            {error && <p className="error-text">{error}</p>}
            <Button type="submit" variant="primary" className="login-btn" disabled={loading}>{loading ? "Logging in..." : "Login"}</Button>
          </form>
        </div>
    </div>
  );
}

export default Login;
