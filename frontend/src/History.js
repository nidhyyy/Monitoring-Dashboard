import { useEffect, useState } from "react";

function History() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/history")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a120b, #2c1b14)",
      color: "#f5e6d3",
      padding: "40px",
      textAlign: "center"
    }}>
      
      <h1 style={{
        color: "#ff8c42",
        marginBottom: "30px"
      }}>
        📜 System History
      </h1>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px"
      }}>
        
        {data.length === 0 ? (
          <p>No data available</p>
        ) : (
          data.map((item, index) => (
            <div key={index} style={{
              background: "#3e2723",
              padding: "20px",
              borderRadius: "15px",
              width: "250px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
              transition: "0.3s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.background = "#4e342e";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.background = "#3e2723";
            }}
            >
              <h3 style={{ color: "#ff8c42" }}>
                Entry #{index + 1}
              </h3>

              <p>🧠 CPU: {item.cpu}%</p>
              <p>💾 Memory: {item.memory}%</p>
              <p>📀 Disk: {item.disk}%</p>

              <p style={{
                marginTop: "10px",
                fontSize: "12px",
                opacity: 0.7
              }}>
                {new Date(item.timestamp).toLocaleString()}
              </p>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default History;