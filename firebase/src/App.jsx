import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider } from "./firebase/firebase";
import GoogleButton from 'react-google-button';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res);
        alert("Account created successfully!");
      })
      .catch((err) => alert(err.message));
  }

  function handleLogin() {
    signInWithPopup(auth, provider)
      .then((res) => {
        alert("Signed in with Google!");
        console.log(res);
      })
      .catch((err) => alert(err.message));
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "420px", borderRadius: "16px" }}>
        <h3 className="text-center mb-4 text-primary">Create Account</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Sign Up
          </button>
        </form>

        <div className="text-center mb-3 text-muted">or</div>

        <GoogleButton
          className="w-100 mb-2"
          onClick={handleLogin}
          style={{ width: "100%", display: "flex", justifyContent: "center" }}
        />

        <p className="text-center mt-3">
          Already have an account?{" "}
          <a href="#" className="text-decoration-none text-primary">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default App;
  