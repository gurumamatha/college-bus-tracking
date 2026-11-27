import { useEffect, useState } from "react";

function StudentDashboard({ email, onLogout }) {
  const [buses, setBuses] = useState([]);
  const [message, setMessage] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  const fetchBuses = async () => {
    try {
      const response = await fetch("http://localhost:5000/buses");
      const data = await response.json();

      if (response.ok) {
        setBuses(Array.isArray(data) ? data : []);
        setMessage("");
      } else {
        setMessage("Unable to load bus details.");
      }
    } catch (error) {
      setMessage("Server connection failed. Check your backend.");
    }
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Smart College Bus Tracking System</h1>

        <h2>Student Dashboard</h2>

        <p>
          <strong>Student Email:</strong> {email}
        </p>

        <hr />

        <h3>Available Bus Details</h3>

        {message && <p style={styles.error}>{message}</p>}

        {buses.length === 0 && !message && (
          <p>Loading bus details...</p>
        )}

        {buses.map((bus, index) => (
          <div key={bus.busNumber || index} style={styles.busCard}>
            <p>
              <strong>Bus Number:</strong> {bus.busNumber}
            </p>

            <p>
              <strong>Driver Name:</strong> {bus.driverName}
            </p>

            <p>
              <strong>Current Location:</strong> {bus.currentLocation}
            </p>

            <p>
              <strong>Status:</strong> {bus.status}
            </p>

            <p>
              <strong>Expected Arrival:</strong>{" "}
              {bus.arrivalTime ?? bus.arrival ?? "Not available"}
            </p>

            <button
              style={styles.button}
              onClick={() => setIsTracking(!isTracking)}
            >
              {isTracking ? "Hide Tracking Details" : "Track My Bus"}
            </button>

            {isTracking && (
              <div style={styles.tracking}>
                <h4>Bus Tracking Details</h4>
                <p>Bus Number: {bus.busNumber}</p>
                <p>Current Location: {bus.currentLocation}</p>
                <p>
                  Note: Live GPS tracking is not connected yet.
                </p>
              </div>
            )}
          </div>
        ))}

        <button style={styles.button} onClick={fetchBuses}>
          Refresh Bus Details
        </button>

        <hr />

        <button
          style={styles.logoutButton}
          onClick={onLogout}
        >
          Back to Login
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
    maxWidth: "650px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  busCard: {
    border: "1px solid #d0d7de",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "20px",
    backgroundColor: "#f9fbfd",
  },
  button: {
    padding: "10px 16px",
    margin: "8px 8px 8px 0",
    backgroundColor: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  logoutButton: {
    padding: "10px 16px",
    marginTop: "10px",
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  tracking: {
    marginTop: "12px",
    padding: "12px",
    backgroundColor: "#e8f5e9",
    borderRadius: "6px",
  },
  error: {
    color: "#d32f2f",
  },
};

export default StudentDashboard;