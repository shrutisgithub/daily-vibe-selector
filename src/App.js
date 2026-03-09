import React, { useEffect, useState } from "react";

function App() {
  const vibes = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😎", label: "Cool" },
    { emoji: "🥳", label: "Excited" },
    { emoji: "😴", label: "Sleepy" },
    { emoji: "😌", label: "Relaxed" },
    { emoji: "🤩", label: "Motivated" },
    { emoji: "😕", label: "Confused" },
    { emoji: "🔥", label: "Energetic" },
  ];

  const STORAGE_KEY = "daily_vibe";

  const [selectedVibe, setSelectedVibe] = useState(null);

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  // Load vibe from localStorage when app starts
  useEffect(() => {
    const savedVibe = localStorage.getItem(STORAGE_KEY);

    if (savedVibe) {
      const parsedData = JSON.parse(savedVibe);
      const today = getTodayDate();

      // Only show saved vibe if it was selected today
      if (parsedData.date === today) {
        setSelectedVibe(parsedData);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  // Handle vibe selection
  const handleVibeSelect = (vibe) => {
    const vibeData = {
      emoji: vibe.emoji,
      label: vibe.label,
      date: getTodayDate(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(vibeData));
    setSelectedVibe(vibeData);
  };

  // Reset vibe
  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSelectedVibe(null);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Daily Vibe Selector</h1>
      <p style={styles.subHeading}>Pick your vibe for today</p>

      <div style={styles.emojiContainer}>
        {vibes.map((vibe, index) => (
          <button
            key={index}
            onClick={() => handleVibeSelect(vibe)}
            style={{
              ...styles.emojiButton,
              ...(selectedVibe?.emoji === vibe.emoji ? styles.selectedEmoji : {}),
            }}
          >
            <span style={styles.emoji}>{vibe.emoji}</span>
            <span style={styles.label}>{vibe.label}</span>
          </button>
        ))}
      </div>

      <div style={styles.messageBox}>
        {selectedVibe ? (
          <p style={styles.message}>
            Selected vibe: <strong>{selectedVibe.label}</strong> {selectedVibe.emoji}
            <br />
            Date: <strong>{selectedVibe.date}</strong>
          </p>
        ) : (
          <p style={styles.message}>No vibe selected yet for today.</p>
        )}
      </div>

      <button onClick={handleReset} style={styles.resetButton}>
        Reset Vibe
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    marginBottom: "10px",
    color: "#222",
  },
  subHeading: {
    marginBottom: "30px",
    color: "#555",
    fontSize: "18px",
  },
  emojiContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "15px",
    width: "100%",
    maxWidth: "700px",
  },
  emojiButton: {
    background: "#fff",
    border: "2px solid #ddd",
    borderRadius: "12px",
    padding: "15px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: "0.3s",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
  },
  selectedEmoji: {
    border: "2px solid #4caf50",
    background: "#e8f5e9",
    transform: "scale(1.05)",
  },
  emoji: {
    fontSize: "32px",
    marginBottom: "8px",
  },
  label: {
    fontSize: "14px",
    color: "#333",
  },
  messageBox: {
    marginTop: "30px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: "500px",
    textAlign: "center",
  },
  message: {
    fontSize: "16px",
    color: "#333",
    margin: 0,
    lineHeight: "1.6",
  },
  resetButton: {
    marginTop: "20px",
    padding: "12px 24px",
    background: "#ff5252",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default App;