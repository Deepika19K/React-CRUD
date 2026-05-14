import { BrowserRouter, Routes, Route } from "react-router-dom";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'
import { useEffect } from "react";

function App() {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users users={users} setUsers={setUsers}/>}/>
        <Route path="/add-user" element={<AddUser users={users} setUsers={setUsers}/>}/>
         <Route path="/edit-user/:id" element={ <EditUser users={users} setUsers={setUsers} />}/>
      </Routes>
          <ToastContainer position="top-right" autoClose={2000}/>
    </BrowserRouter>
  );
}

export default App;