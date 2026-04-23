import { useNavigate } from "react-router-dom";
import theme from "../theme";
import Button from "./Button";
function Home() {
  const navigate = useNavigate();

  return (
   <div style={{
  minHeight: "100vh",
  width: "100%",
 background: theme.colors.background,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  color: theme.colors.text,
  textAlign: "center",
  padding: "40px 0"
}}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
        🚀 System Monitoring Dashboard
      </h1>

      <p style={{ opacity: 0.8, marginBottom: "30px" }}>
        Real-time CPU, Memory & Disk tracking with live analytics
      </p>
      <div style={{ marginTop: "20px" }}>
  <Button 
    text="Go to Dashboard →" 
    onClick={() => navigate("/dashboard")} 
  />
</div>
      
      {/* FEATURES SECTION */}
<div style={{
  border: "1px solid rgba(255,255,255,0.08)",
  marginTop: "60px",
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "20px",
  width: "80%"
}}>
  
  {[
    {
      title: "📡 Real-Time Monitoring",
      desc: "Live CPU, Memory & Disk tracking using WebSockets"
    },
    {
      title: "📊 Interactive Analytics",
      desc: "Dynamic charts with smooth real-time updates"
    },
    {
      title: "🚨 Smart Alerts",
      desc: "Automatic warnings when CPU usage exceeds limits"
    },
    {
      title: "🕒 Historical Insights",
      desc: "Track past system performance and trends over time"
    }
  ].map((feature, index) => (
    <div
      key={index}
      style={{
        background: "rgba(255,255,255,0.05)",
        padding: "20px",
        borderRadius: "15px",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.1)",
        transition: "0.3s",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.background = "rgba(255,255,255,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
      }}
    >
      <h3>{feature.title}</h3>
      <p style={{ opacity: 0.8, marginTop: "10px" }}>
        {feature.desc}
      </p>
    </div>
  ))}

</div>
{/* MINI STATS */}
<div style={{
  marginTop: "60px",
  width: "80%",
  textAlign: "center"
}}>
  <h2 style={{ marginBottom: "20px" }}>📊 Live System Snapshot</h2>

  <div style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  }}>

    {[
      { label: "CPU", value: "45%", color: "#00ff99" },
      { label: "Memory", value: "70%", color: "#00bfff" },
      { label: "Disk", value: "90%", color: "#ffcc00" }
    ].map((item, index) => (
      <div key={index} style={{
        background: "rgba(255,255,255,0.05)",
        padding: "20px",
        borderRadius: "12px",
        width: "150px",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.1)"
      }}>
        <h3>{item.label}</h3>
        <h2 style={{ color: item.color }}>{item.value}</h2>
      </div>
    ))}

  </div>

  {/* HISTORY BUTTON */}
  <div style={{ marginTop: "30px" }}>
  <Button 
    text="View History →" 
    onClick={() => navigate("/history")} 
  />
</div>
</div>
{/* ABOUT */}
<div style={{
  marginTop: "80px",
  width: "80%",
  display: "flex",
  justifyContent: "center"
}}>
  <div style={{
    background: "rgba(255,255,255,0.05)",
    padding: "30px",
    borderRadius: "20px",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.1)",
    textAlign: "center",
    width: "400px",
    transition: "0.3s"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.03)";
    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
  }}
  >
    
    <h2 style={{ marginBottom: "10px" }}>👩‍💻 About Developer</h2>

    <p style={{ fontSize: "18px", fontWeight: "bold" }}>
      Nidhi Savita
    </p>

    <p style={{ opacity: 0.8, marginTop: "5px" }}>
      Computer Science Engineer | Developer
    </p>

    <div style={{ marginTop: "20px", lineHeight: "1.8" }}>
      <p>📧 your-email@gmail.com</p>

      <p>
        🔗 <a 
          href="https://linkedin.com" 
          target="_blank" 
          rel="noreferrer"
          style={{
            color: "#00bfff",
            textDecoration: "none"
          }}
          onMouseEnter={(e) => e.target.style.textDecoration = "underline"}
          onMouseLeave={(e) => e.target.style.textDecoration = "none"}
        >
          LinkedIn Profile
        </a>
      </p>
    </div>

  </div>
</div>
    </div>
  );
}

export default Home;