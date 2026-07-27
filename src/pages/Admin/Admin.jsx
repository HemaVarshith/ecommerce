import { useState} from "react";
import { useNavigate } from "react-router-dom";
import "../../pages/Admin/Admin.css"

function Admin(){
    const navigate=useNavigate("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [showPassword,setShowPassword]=useState(false);

    const handleAdminLogin=()=>{
        alert("admin ui is created");
    };
    return(
        <div className="page">
            {/* logo */}
            <div className="logo">
                <div className="logo-icon">
                    <img src="src/assets/images/logo.png"
                    alt="logo"/>
                </div>
            </div>
            {/* Admin Login Card */}
            <div className="login-card">
                <h2>Admin Login</h2>
                <p className="sub-title">Enter your credentials to access the admin panel</p>
                <form
                onSubmit={(e)=>{
                    e.preventDefault();
                    handleSignup();
                }}
                >
                    <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    required
                    onChange={(e)=>setEmail(e.target.value)}/>

                    <input
                    type={showPassword?"text":"password"}
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e)=>setShowPassword(e.target.value)}/>

                    {/* showPassword */}
                    <div className="show-pass">
                        <label>
                            <input
                            type="checkbox"
                            // checked="showPassword"
                            onChange={(e)=>setShowPassword(e.target.checked)}
                            />
                            Show Password
                        </label>
                    </div>

                    <button className="primary-btn"
                    type="submit">
                     Login
                    </button>
                    {/* <div className="sign-up">
                        User Login?
                        <span
                        className="link"
                        onClick={()=>navigate("/login")}
                        >
                            Login
                        </span>
                    </div> */}
                    <div className="sign-up">
                        If Not Admin?{" "}
                        <span
                        onClick={()=>navigate("/login")}
                        className="link"
                        >
                             LogIn
                        </span>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Admin;