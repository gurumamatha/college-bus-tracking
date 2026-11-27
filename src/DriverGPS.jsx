import { useState } from "react";

function DriverGPS() {
  const [message, setMessage] = useState("");
  const [sharing, setSharing] = useState(false);
  const [watchId, setWatchId] = useState(null);

  const startGPS = () => {
    if (!navigator.geolocation) {
      setMessage("GPS location is not supported by this browser.");
      return;
    }

    const id = navigator.geolocation.watchPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const response = await fetch(
            "http://localhost:5000/buses/BUS-101/location",
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ latitude, longitude }),
            }
          );

          const data = await response.json();

          if (response.ok) {
            setMessage(
              `GPS updated: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
            );
          } else {
            setMessage(data.message || "GPS update failed.");
          }
        } catch (error) {
          setMessage("Backend connection failed.");
        }
      },
      (error) => {
        setMessage("Location permission allow cheyyi: " + error.message);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000,
      }
    );

    setWatchId(id);
    setSharing(true);
    setMessage("Getting GPS location...");
  };

  const stopGPS = () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
    }

    setWatchId(null);
    setSharing(false);
    setMessage("GPS sharing stopped.");
  };

  return (
    <div style={{ padding: "25px", fontFamily: "Arial" }}>
      <h1>Driver GPS Tracking</h1>
      <p>Bus Number: BUS-101</p>

      {!sharing ? (
        <button onClick={startGPS}>Start GPS Sharing</button>
      ) : (
        <button onClick={stopGPS}>Stop GPS Sharing</button>
      )}

      <p>{message}</p>
    </div>
  );
}

export default DriverGPS;