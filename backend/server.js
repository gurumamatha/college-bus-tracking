const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Test backend
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

// Student Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM students WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error("Login error:", err);
      return res.status(500).json({
        message: "Database error"
      });
    }

    if (results.length > 0) {
      return res.json({
        message: "Login successful"
      });
    }

    return res.status(401).json({
      message: "Invalid email or password"
    });
  });
});

// Student Registration
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Please fill all fields"
    });
  }

  const sql =
    "INSERT INTO students (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.error("Registration error:", err);

      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Email already registered"
        });
      }

      return res.status(500).json({
        message: "Registration failed"
      });
    }

    return res.status(201).json({
      message: "Registration successful"
    });
  });
});

// Get all buses from MySQL
app.get("/buses", (req, res) => {
  const sql = "SELECT * FROM buses";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Bus fetch error:", err);
      return res.status(500).json({
        message: "Failed to fetch bus details"
      });
    }

    return res.json(results);
  });
});

// Get one bus by bus number
app.get("/buses/:busNumber", (req, res) => {
  const busNumber = req.params.busNumber;

  const sql =
    "SELECT * FROM buses WHERE bus_number = ?";

  db.query(sql, [busNumber], (err, results) => {
    if (err) {
      console.error("Bus fetch error:", err);
      return res.status(500).json({
        message: "Failed to fetch bus details"
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Bus not found"
      });
    }

    return res.json(results[0]);
  });
});

// Start backend server
const PORT = 5000;
app.put("/buses/:busNumber", (req, res) => {
  console.log("PUT BUS ROUTE HIT");
  console.log("Bus number:", req.params.busNumber);
  console.log("Request body:", req.body);
const { busNumber } = req.params;
const { current_location, status, arrival_minutes } = req.body;

  if (
    !current_location ||
    !status ||
    arrival_minutes === undefined ||
    Number(arrival_minutes) < 0
  ) {
    return res.status(400).json({
      message: "Please enter valid bus details"
    });
  }

  const sql = `
    UPDATE buses
    SET current_location = ?,
        status = ?,
        arrival_minutes = ?
    WHERE bus_number = ?
  `;

  db.query(
    sql,
    [current_location, status, Number(arrival_minutes), busNumber],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to update bus details"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Bus not found"
        });
      }

      res.json({
        message: "Bus details updated successfully"
      });
    }
  );
});
/* GPS Tracking API */

// Receive the driver's current GPS location
app.put("/buses/:busNumber/location", (req, res) => {
  const { busNumber } = req.params;
  const { latitude, longitude } = req.body;

  if (
    typeof latitude !== "number" ||
    typeof longitude !== "number" ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return res.status(400).json({
      message: "Valid latitude and longitude are required",
    });
  }

  const sql = `
    UPDATE buses
    SET latitude = ?, longitude = ?
    WHERE busNumber = ?
  `;

  db.query(
    sql,
    [latitude, longitude, busNumber],
    (error, result) => {
      if (error) {
        console.error("GPS update error:", error);

        return res.status(500).json({
          message: "Could not update GPS location. Check database columns.",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Bus not found",
        });
      }

      res.json({
        message: "GPS location updated successfully",
        busNumber,
        latitude,
        longitude,
      });
    }
  );
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});