import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import "../../pages/Login/Login.css";
import { USER_ID } from "../../constants/users";
import axios from "axios";
import { BASE_URL } from "../../constants/apiConstants";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [userName,setUserName]=useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, {
      email: email,
      password: password,
    });

const data = res.data;

// STORE TOKEN
localStorage.setItem("accessToken", data.access_token);
localStorage.setItem("refreshToken", data.refresh_token);
localStorage.setItem("isLoggedIn", "true");

// STORE USER DETAILS
localStorage.setItem("userId", data.data.id);
localStorage.setItem("userName", data.data.name);
localStorage.setItem("email", data.data.email);

    // //  STORE TOKEN
    // localStorage.setItem("accessToken", data.access_token);
    // localStorage.setItem("refreshToken",data.refresh_token);
    // localStorage.setItem("isLoggedIn", "true");
    // localStorage.setItem("email", email);
    

    setIsLoggedIn(true);
    setMessage("Login successful");

    setTimeout(() => {
      navigate("/");
    }, 500);

  } catch (error) {
    setMessage(error.response?.data?.detail || "Login failed");
  }
};

  return (
  <div className="page">
    <div className="header">
      <div></div>
    <div className="logo">
      <div className="logo-icon">
        <img
          src="src/assets/images/logo.png"
          alt="logo"
        />
      </div>
    </div>

    <button 
        type="button"
        className="admin-btn"
        onClick={()=>navigate("/admin-login")}
        >
          Admin Login
        </button>
        </div>

    <div className="login-card">
      <h2>Welcome Back!</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
      >
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* SHOW PASSWORD */}
        <div className="show-pass">
          <label>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>
        </div>
        <div className="options">
            <a href="#" className="forgot-password">
              Forgot password?
           </a>
        </div>
        <button className="primary-btn" type="submit">
          Login
        </button>
        {message && (
          <p className="message" style={{
            color: message === "Login successful" ? "green" : "red"
          }}>
            {message}
          </p>
        )}

        {/* SIGN UP */}
        <div className="sign-up">
          Don't have an account?
          <span
           className="link"
            onClick={()=>navigate("/signup")}
            >
            Sign up
            </span>
        </div>
      </form>
    </div>
  </div>
);
}

export default Login;