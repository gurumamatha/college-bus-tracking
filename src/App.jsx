import { useState } from "react";
import StudentDashboard from "./StudentDashboard";
import AdminDashboard from "./AdminDashboard";
import DriverGPS from "./DriverGPS";

function App() {
  const [isRegister, setIsRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDriver, setIsDriver] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isRegister
      ? "http://localhost:5000/register"
      : "http://localhost:5000/login";

    const body = isRegister
      ? { name, email, password }
      : { email, password };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      setMessage(data.message || "Request completed.");

      if (isRegister && response.ok) {
        setName("");
        setEmail("");
        setPassword("");
      }

      if (!isRegister && response.ok) {
        setIsLoggedIn(true);
        setIsAdmin(false);
        setIsDriver(false);
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  // Driver GPS page
  if (isDriver) {
    return (
      <div>
        <DriverGPS />

        <button
          onClick={() => {
            setIsDriver(false);
            setMessage("");
          }}
          style={styles.backButton}
        >
          Back to Login
        </button>
      </div>
    );
  }

  // Admin dashboard
  if (isAdmin) {
    return (
      <div>
        <AdminDashboard />

        <button
          onClick={() => {
            setIsAdmin(false);
            setMessage("");
          }}
          style={styles.backButton}
        >
          Back to Login
        </button>
      </div>
    );
  }

  // Student dashboard
  if (isLoggedIn) {
    return (
      <StudentDashboard
        email={email}
        onLogout={() => {
          setIsLoggedIn(false);
          setMessage("");
        }}
      />
    );
  }

  // Login and registration page
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.mainHeading}>
          Smart College Bus Tracking System
        </h1>

        <h2 style={styles.loginHeading}>
          {isRegister ? "Student Registration" : "Student Login"}
        </h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={styles.input}
              />
              <br />
              <br />
            </>
          )}

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <br />
          <br />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <br />
          <br />

          <button type="submit" style={styles.button}>
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p>{message}</p>

        <button
          onClick={() => {
            setIsRegister(!isRegister);
            setMessage("");
          }}
          style={styles.button}
        >
          {isRegister
            ? "Already have an account? Login"
            : "New student? Register"}
        </button>

        <hr />

        <button
          onClick={() => {
            setIsAdmin(true);
            setMessage("");
          }}
          style={styles.button}
        >
          Admin Dashboard
        </button>

        <br />

        <button
          onClick={() => {
            setIsDriver(true);
            setMessage("");
          }}
          style={styles.driverButton}
        >
          Driver GPS Tracking
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f0f4f8",
    padding: "30px 15px",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    maxWidth: "500px",
    margin: "0 auto",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  // Thick bright blue project heading
  mainHeading: {
    color: "#0000FF",
    fontWeight: 900,
    fontSize: "30px",
    lineHeight: 1.4,
    marginBottom: "20px",
    WebkitTextStroke: "0.5px #0000FF",
  },

  // Thick dark blue login heading
  loginHeading: {
    color: "#0000CD",
    fontWeight: 900,
    fontSize: "26px",
    marginBottom: "20px",
    WebkitTextStroke: "0.5px #0000CD",
  },

  input: {
    width: "90%",
    maxWidth: "350px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },

  button: {
    padding: "10px 16px",
    margin: "6px",
    backgroundColor: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  driverButton: {
    padding: "10px 16px",
    margin: "8px",
    backgroundColor: "#16834a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  backButton: {
    padding: "10px 16px",
    margin: "15px",
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default App;