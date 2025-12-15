import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api"; 
import "./Login.css"; 

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", { email, password });

    
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);

      navigate("/dashboard"); 
    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="addUser">
        <h3>Sign In</h3>

        <form onSubmit={handleLogin}>
          <div className="inputGroup">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-success">Login</button>
        </form>

        <div className="login">
          <p>Don't have an account?</p>
          <Link to="/" className="btn-primary">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};
