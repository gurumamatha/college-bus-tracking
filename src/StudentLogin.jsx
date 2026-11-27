import { useState } from "react";
import StudentDashboard from "./StudentDashboard";

function StudentLogin() {

  const [loggedIn, setLoggedIn] = useState(false);

  if (loggedIn) {
    return <StudentDashboard />;
  }

  return (
    <div className="login-page">

      <div className="login-box">

        <div className="login-icon">🎓</div>

        <h1>Student Login</h1>

        <p>College Bus Tracking System</p>

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
        />

        <button onClick={() => setLoggedIn(true)}>
          Login
        </button>

        <p className="login-note">
          New student? Contact college administration.
        </p>

      </div>

    </div>
  );
}

export default StudentLogin;