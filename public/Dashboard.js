import React, { useState, useEffect } from 'react';

const AgriSenseDashboard = () => {
  // 1. STATE MANAGEMENT: Dito iniimbak ang data na pwedeng magbago
  const [moisture, setMoisture] = useState(42);
  const [pumpStatus, setPumpStatus] = useState("OFF");
  const [valvesActive, setValvesActive] = useState(0);

  // 2. REAL-TIME SIMULATION: Sa actual, dito mo ikokonekta ang Firebase 'onValue' listener
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulation ng pagbaba ng moisture
      setMoisture((prev) => {
        const newValue = prev > 35 ? prev - 1 : 55; // Bababa hanggang 35 tapos babalik sa 55
        
        // AUTONOMOUS LOGIC: Kapag bumaba sa 40%, mag-o-ON ang system
        if (newValue < 40) {
          setPumpStatus("ON");
          setValvesActive(4);
        } else {
          setPumpStatus("OFF");
          setValvesActive(0);
        }
        return newValue;
      });
    }, 3000); // Mag-uupdate kada 3 segundo

    return () => clearInterval(interval);
  }, []);

  // 3. INTERNAL STYLES (Dito galing ang design mo)
  const styles = {
    wrapper: { fontFamily: "'Segoe UI', sans-serif", backgroundColor: "#f4f7f6", minHeight: "100vh", margin: 0 },
    navbar: { backgroundColor: "#2c3e50", color: "white", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" },
    brandName: { fontSize: "24px", fontWeight: "bold" },
    logoutBtn: { backgroundColor: "#e74c3c", color: "white", border: "none", padding: "8px 20px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" },
    container: { padding: "40px", maxWidth: "1200px", margin: "auto" },
    cardContainer: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
    card: { background: "white", padding: "25px", borderRadius: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)", textAlign: "center" },
    label: { margin: 0, color: "#7f8c8d", fontSize: "13px", textTransform: "uppercase" },
    value: { fontSize: "36px", fontWeight: "bold", margin: "15px 0", color: "#2c3e50" },
    badge: { display: "inline-block", padding: "5px 15px", borderRadius: "20px", fontSize: "12px", backgroundColor: "#ecf0f1", color: "#7f8c8d" },
    textOn: { color: "#2ecc71" },
    textOff: { color: "#e74c3c" }
  };

  return (
    <div style={styles.wrapper}>
      {/* Navigation Bar */}
      <nav style={styles.navbar}>
        <div style={styles.brandName}>AgriSense</div>
        <button style={styles.logoutBtn} onClick={() => alert("Logging out...")}>Logout</button>
      </nav>

      {/* Main Content */}
      <div style={styles.container}>
        <div style={{ marginBottom: "30px" }}>
          <h1 style={{ margin: 0 }}>Tap Rain Farm Dashboard</h1>
          <p style={{ color: "#7f8c8d" }}>Real-time IoT Soil Moisture Monitoring</p>
        </div>

        <div style={styles.cardContainer}>
          {/* Soil Moisture Card */}
          <div style={{ ...styles.card, borderTop: "5px solid #2ecc71" }}>
            <h3 style={styles.label}>Soil Moisture</h3>
            <div style={styles.value}>{moisture}%</div>
            <div style={styles.badge}>{moisture < 40 ? "Watering Needed" : "Normal Condition"}</div>
          </div>

          {/* Pump Status Card */}
          <div style={{ ...styles.card, borderTop: "5px solid #3498db" }}>
            <h3 style={styles.label}>Pump Status</h3>
            <div style={{ ...styles.value, color: pumpStatus === "ON" ? "#2ecc71" : "#e74c3c" }}>
              {pumpStatus}
            </div>
            <div style={styles.badge}>Autonomous Mode</div>
          </div>

          {/* Valve Card */}
          <div style={{ ...styles.card, borderTop: "5px solid #f1c40f" }}>
            <h3 style={styles.label}>Valves Active</h3>
            <div style={styles.value}>{valvesActive} / 4</div>
            <div style={styles.badge}>Synchronized System</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgriSenseDashboard;