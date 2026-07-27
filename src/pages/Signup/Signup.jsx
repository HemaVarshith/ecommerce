import { useState} from "react";
import { useNavigate } from "react-router-dom";
import "../../pages/Signup/Signup.css";

function Signup(){
    const navigate=useNavigate();
    const[name, setName]=useState("");
    const[email, setEmail]=useState("");
    const[password, setPassword]=useState("");
    const[showPassword, setShowPassword]=useState(false);

    const handleSignup= ()=>{
        alert("signup ui is created");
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
            {/* signupcard */}
            <div className="login-card">
                <h2>Create Account</h2>
                <p className="sub-title">Sign up to continue</p>
                <form
                onSubmit={(e)=>{
                    e.preventDefault();
                    handleSignup();
                }}
                >
                    <input
                    type="text"
                    placeholder="Enter User Name "
                    value={name}
                    required
                    onChange={(e)=>setName(e.target.value)}
                    />
                    <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    required
                    onChange={(e)=>setEmail(e.target.value)}/>
                    <input 
                    type={showPassword ? "text":"password"}
                    placeholder="Enter Password"
                    value={password}
                    required
                    onChange={(e)=>setPassword(e.target.value)}
                    />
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
                        Sign Up
                    </button>
                    {/* remember me */}
                    {/* <div className="show-pass">
                        <label>
                            <input type="checkbox" defaultChecked/>
                            Remember Me
                        </label>
                    </div> */}
                    <div className="sign-up">
                        Already have an account?{" "}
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
}

export default Signup