import { useEffect, useState } from "react";

function BusTracking() {
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBus = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/buses");

      if (!response.ok) {
        throw new Error("Unable to fetch bus details");
      }

      const data = await response.json();

      if (data.length === 0) {
        setError("No bus details found in database.");
        setBus(null);
      } else {
        setBus(data[0]);
      }
    } catch (err) {
      setError("Unable to connect to the bus server.");
      setBus(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBus();
  }, []);

  if (loading) {
    return <h2>Loading bus details...</h2>;
  }

  if (error) {
    return (
      <div>
        <h2>Bus Tracking</h2>
        <p>{error}</p>
        <button onClick={fetchBus}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <h1>🚌 College Bus Tracking</h1>

      <h2>Bus Information</h2>

      <p><b>Bus Number:</b> {bus.bus_number}</p>
      <p><b>Driver Name:</b> {bus.driver_name}</p>
      <p><b>Status:</b> {bus.status}</p>
      <p><b>Current Location:</b> {bus.current_location}</p>
      <p><b>Estimated Arrival:</b> {bus.arrival_minutes} minutes</p>

      <hr />

      <h2>📍 Live Location</h2>
      <p>{bus.current_location}</p>

      <button onClick={fetchBus}>
        🔄 Refresh Location
      </button>
    </div>
  );
}

export default BusTracking;