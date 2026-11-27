import { useEffect, useState } from "react";

function AdminDashboard() {
  const [bus, setBus] = useState(null);
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Available");
  const [arrival, setArrival] = useState(10);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load bus details from backend
  async function loadBus() {
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/buses");

      if (!response.ok) {
        throw new Error("Failed to load bus details.");
      }

      const data = await response.json();

      if (data.length === 0) {
        setBus(null);
        setMessage("No bus found in database.");
        return;
      }

      setBus(data[0]);
      setLocation(data[0].current_location || "");
      setStatus(data[0].status || "Available");
      setArrival(data[0].arrival_minutes ?? 10);
    } catch (error) {
      setMessage(
        "Cannot connect to backend. Please check whether the server is running."
      );
    }
  }

  useEffect(() => {
    loadBus();
  }, []);

  // Update bus details
  async function updateBus(e) {
    e.preventDefault();

    if (!bus) {
      setMessage("Bus details are not available.");
      return;
    }

    if (!location.trim() || Number(arrival) < 0) {
      setMessage("Please enter valid bus details.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      console.log("Updating bus:", bus.bus_number);

      const response = await fetch(
        `http://localhost:5000/buses/${encodeURIComponent(
          bus.bus_number
        )}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            current_location: location.trim(),
            status: status,
            arrival_minutes: Number(arrival)
          })
        }
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "Server returned HTML instead of JSON. Check backend server and PUT route."
        );
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to update bus details.");
      }

      setBus({
        ...bus,
        current_location: location.trim(),
        status: status,
        arrival_minutes: Number(arrival)
      });

      setMessage("Bus details updated successfully!");
    } catch (error) {
      console.error("Bus update error:", error);
      setMessage(error.message || "Failed to update bus details.");
    } finally {
      setLoading(false);
    }
  }

  // Loading and error display
  if (!bus) {
    return (
      <div style={styles.container}>
        <h1>🚌 Admin Dashboard</h1>
        <p>{message || "Loading bus details..."}</p>
        <button onClick={loadBus} style={styles.button}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>🚌 Admin Dashboard</h1>
      <p style={styles.subtitle}>Smart College Bus Tracking System</p>

      <div style={styles.card}>
        <h2>Bus Information</h2>

        <p>
          <strong>Bus Number:</strong> {bus.bus_number}
        </p>

        <p>
          <strong>Driver Name:</strong> {bus.driver_name}
        </p>

        <p>
          <strong>Current Location:</strong> {bus.current_location}
        </p>

        <p>
          <strong>Status:</strong> {bus.status}
        </p>

        <p>
          <strong>Estimated Arrival:</strong>{" "}
          {bus.arrival_minutes} minutes
        </p>
      </div>

      <div style={styles.card}>
        <h2>Update Bus Details</h2>

        <form onSubmit={updateBus}>
          <label style={styles.label}>Current Location</label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter current bus location"
            required
            style={styles.input}
          />

          <label style={styles.label}>Bus Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={styles.input}
          >
            <option value="Available">Available</option>
            <option value="On the way">On the way</option>
            <option value="Delayed">Delayed</option>
            <option value="Not Available">Not Available</option>
          </select>

          <label style={styles.label}>
            Estimated Arrival (minutes)
          </label>

          <input
            type="number"
            min="0"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
            required
            style={styles.input}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? "Updating..." : "Update Bus"}
          </button>
        </form>

        {message && (
          <p style={styles.message} role="status">
            {message}
          </p>
        )}
      </div>

      <button onClick={loadBus} style={styles.refreshButton}>
        Refresh Bus Details
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    color: "#222"
  },
  subtitle: {
    color: "#666",
    marginBottom: "20px"
  },
  card: {
    backgroundColor: "#f8fafc",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px"
  },
  label: {
    display: "block",
    marginTop: "15px",
    marginBottom: "6px",
    fontWeight: "bold"
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "11px",
    border: "1px solid #bbb",
    borderRadius: "5px",
    fontSize: "15px"
  },
  button: {
    marginTop: "18px",
    padding: "12px 18px",
    backgroundColor: "#1769aa",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "15px"
  },
  refreshButton: {
    padding: "10px 15px",
    backgroundColor: "#e5e7eb",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  message: {
    marginTop: "15px",
    fontWeight: "bold",
    overflowWrap: "anywhere"
  }
};

export default AdminDashboard;