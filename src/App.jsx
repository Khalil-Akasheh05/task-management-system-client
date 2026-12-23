import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Login from "./Pages/Login";

// Admin
import AdminHome from "./Pages/Admin/AdminHome";
import AddUser from "./Pages/Admin/AddUser";
import ManageUser from "./Pages/Admin/ManageUser";
import AdminNavbar from "./Components/Admin/AdminNavbar";

// Employee
import EmployeeHome from "./Pages/Employee/Home";
import EditProfile from "./Pages/Employee/EditProfile";
import EmployeeNavbar from "./Components/Employee/Navbar";

// Manager
import ManagerHome from "./Pages/Manager/Home";
import AddTask from "./Pages/Manager/AddTask";
import ManageTask from "./Pages/Manager/ManageTask";
import Report from "./Pages/Manager/Report";
import ManagerNavbar from "./Components/Manager/Navbar";
import AssistantSidebar from "./Components/Manager/AssistantSidebar";

import ProtectedRoute from "./ProtectedRoute";

function Layout({ children }) {
  const location = useLocation();

  // ✅ Admin routes
  const isAdminRoute =
    location.pathname === "/AdminHome" ||
    location.pathname === "/AddUser" ||
    location.pathname.startsWith("/ManageUser");

  // ✅ Manager routes
  const isManagerRoute =
    location.pathname === "/ManagerHome" ||
    location.pathname.startsWith("/ManageTask") ||
    location.pathname === "/AddTask" ||
    location.pathname === "/Report";

  // ✅ Employee routes
  const isEmployeeRoute =
    location.pathname === "/EmployeeHome" ||
    location.pathname === "/EditProfile";

  if (isAdminRoute) {
    return (
      <>
        <AdminNavbar />
        {children}
      </>
    );
  }

  if (isManagerRoute) {
    return (
      <>
        <ManagerNavbar />
        {children}
        <AssistantSidebar />
      </>
    );
  }

  if (isEmployeeRoute) {
    return (
      <>
        <EmployeeNavbar />
        {children}
      </>
    );
  }

  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* ================= ADMIN ================= */}
          <Route
            path="/AdminHome"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/AddUser"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AddUser />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ManageUser/:id"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ManageUser />
              </ProtectedRoute>
            }
          />

          {/* ================= MANAGER ================= */}
          <Route
            path="/ManagerHome"
            element={
              <ProtectedRoute allowedRoles={["manager"]}>
                <ManagerHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/AddTask"
            element={
              <ProtectedRoute allowedRoles={["manager"]}>
                <AddTask />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ManageTask/:taskId"
            element={
              <ProtectedRoute allowedRoles={["manager"]}>
                <ManageTask />
              </ProtectedRoute>
            }
          />

          <Route
            path="/Report"
            element={
              <ProtectedRoute allowedRoles={["manager"]}>
                <Report />
              </ProtectedRoute>
            }
          />

          {/* ================= EMPLOYEE ================= */}
          <Route
            path="/EmployeeHome"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <EmployeeHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/EditProfile"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <EditProfile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
