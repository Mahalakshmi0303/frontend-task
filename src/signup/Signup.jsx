import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api"; // Axios instance
import "./Signup.css"; // <-- import CSS here

export const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/signup", { name, email, password });
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      if (err.response && err.response.data.detail) {
        alert(err.response.data.detail);
      } else {
        alert("Something went wrong. Try again!");
      }
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="addUser">
        <h3>Sign Up</h3>
        <form onSubmit={handleSignup}>
          <div className="inputGroup">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>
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
          <button type="submit" className="btn-success">
            Sign Up
          </button>
        </form>
        <div className="login">
          <p>Already have an account?</p>
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};
