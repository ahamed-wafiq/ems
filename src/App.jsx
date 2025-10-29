import React, { useContext, useEffect, useState} from "react";
import Login from "./components/Auth/Login.jsx"; 
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard.jsx";
import AdminDashboard from "./components/Dashboard/AdminDashboard.jsx";
import { saveToLocalStorage } from "./utils/localStorage.jsx";
import { AuthContext } from "./context/AuthProvider.jsx";

function App() {
 
  const [user, setUser] = useState(null);
  const [Loginuserdata, setLoginuserdata] = useState(null);
  const [userData,setUserData] = useContext(AuthContext);
   useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoginuserdata(userData.data);
    }
  }, []);
  const Loginhandle = (email, password) => {
    // Dummy authentication logic
    if (email === "admin@company.com" && password === "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin"}));
    } else if (userData) {
      const employee = userData.find((e) => e.email == email && e.password == password);
      if (employee) {
        setLoginuserdata(employee);
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", data: employee}));
        setUser("employee");
      }
    }else{
      alert("Invalid credentials");
    }
  };
  return (
    <>
      {!user ? <Login onLogin={Loginhandle} /> : ''}
      {user === "employee" ? <EmployeeDashboard ChangeUser={setUser} user={Loginuserdata} /> : ""}
      {user === "admin" ? <AdminDashboard ChangeUser={setUser} /> : ""}
    
    </>
  );
}

export default App;
