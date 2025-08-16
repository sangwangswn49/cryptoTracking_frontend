import "./Login.css";
import { useRef, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import AuthAPI from "../api/AuthAPI";
import { useAuth } from "../contexts/AuthContext";

export default function Registration() {
  const [userName, setuserName] = useState("");
  const [passWord, setpassWord] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const userNameRef = useRef(null);
  const navigate = useNavigate();
  const { register } = AuthAPI(); 
  const { setToken } = useAuth();

  const handleRegistration = (e) => {
    e.preventDefault();
    console.log("Registering with:", userName, passWord, name);
    register({
      "userName": userName,
      "passWord": passWord,
      "name": name
    })
      .then((data) => {
        if (data && data.token) {
          setToken(data.token);
          localStorage.setItem('userName', userName);
          navigate(`/home`);
          // window.location.reload(true);
        } else {
          setMessage("Registration failed. Please try again.");
          setuserName("");
          setpassWord("");
          setName("");
        }
      })
      .catch((error) => {
        console.error('Registration error:', error);
        setMessage("An error occurred during registration. Please try again.");
        setuserName("");
        setpassWord("");
        setName("");
      });
  }
  
  return (
    <div className="App">
      <div className="title">
        <h2>Registration for Crypto Marketplace Website</h2>
        <img style={{width:"50px", paddingBottom:"20px"}} src="src/assets/vite.svg" alt=""/>
      </div>
      <form className="form__container" onSubmit={handleRegistration}>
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
        <div className="form__controls">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="name"
            value={name}
            onChange={(e) => setName(e.target.value)} 
          />
        </div>
        <div className="button_controls">                
          <button className="button" type="submit">
            Sign up
          </button>       
        </div>
        <div style={{display:"flex", alignItems:"center"}}>
          <h5>Already have account?</h5>
          <Link to="/">
            <div className="signup">Sign in</div>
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
