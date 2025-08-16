import "./Login.css";
import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import AuthAPI from "../api/AuthAPI";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [userName, setuserName] = useState("");
  const [passWord, setpassWord] = useState("");
  const [message, setMessage] = useState("");
  const userNameRef = useRef(null);
  const navigate = useNavigate(); 
  const { login } = AuthAPI(); 
  const { token, setToken } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Logging in with:", userName, passWord);
    login({ 
      "userName": userName,
      "passWord": passWord
    })
      .then((data) => {
        if (data) {
          setToken(data.token);
          localStorage.setItem('userName', userName);
          navigate(`/home`);
          // window.location.reload(true);
        } else {
          setMessage("Login failed. Please try again.");
          setuserName("");
          setpassWord("");
        }
      })
      .catch((error) => {
        console.error('Login error:', error);
        setMessage("An error occurred during login. Please try again.");
        setuserName("");
        setpassWord(""); 
      });
  }
  
  return (
    <div className="App">
      <div className="title">
        <h2>Login Crypto Marketplace Website</h2>
        <img style={{width:"50px", paddingBottom:"20px"}} src="src/assets/vite.svg" alt=""/>
      </div>
      <form className="form__container" onSubmit={handleLogin}>
        <div className="form__controls">
          <label htmlFor="userName">Username</label>
          <input
            ref={userNameRef}
            type="text"
            id="userName"
            value={userName}
            onChange={(e) => setuserName(e.target.value)}
          />
        </div>
        <div className="form__controls">
          <label htmlFor="passWord">Password </label>
          <input
            id="passWord"
            type="passWord"
            value={passWord}
            onChange={(e) => setpassWord(e.target.value)}
          />
        </div>
        <div className="button_controls">
          <button type="submit" className="button">
            Sign in
          </button>
        </div>
        <div style={{display:"flex", alignItems:"center"}}>
          <h5>Don't have an account?</h5>
          <Link to="/sign-up">
            <div className="signup">Sign up</div>
          </Link>
        </div>
      </form>
      <div className="modal">
        <div className="modal-content">
          <br></br>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}
