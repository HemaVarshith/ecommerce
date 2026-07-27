import { useState } from "react";
import { ToastContainer } from "react-toastify";
import { Routes, Route, Navigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css"
import {  useRef, useEffect } from "react";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard"
import Cart from "./pages/Cart/Cart"
import Summary from "./pages/Summary/Summary"
import Orders from "./pages/Orders/Orders"
import "./index.css"
import Signup from "./pages/Signup/Signup";
import AdminLogin from "./pages/Admin/Admin";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });


  return (
    <>
   <ToastContainer  className="toastPosition" position="top-right" autoClose={2000}
  hideProgressBar={true}/>
    <Routes>
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to="/"  />
          ) : (
            <Login setIsLoggedIn={setIsLoggedIn} />
          )
        }
      />

      <Route
      path="/signup"
      element={<Signup/>}
      />

     <Route
     path="/admin-login"
     element={<AdminLogin/>}
     />
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <Dashboard setIsLoggedIn={setIsLoggedIn} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/cart"
        element={
          isLoggedIn ? (
            <Cart setIsLoggedIn={setIsLoggedIn}/>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
       <Route
        path="/summary"
        element={
          isLoggedIn ? (
            <Summary setIsLoggedIn={setIsLoggedIn}/>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
            path="/orders"
            element={
              isLoggedIn ? (
                <Orders setIsLoggedIn={setIsLoggedIn} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
    </Routes>
    </>
  );
}

export default App;

