import { useEffect, useState } from "react";
import theme from "../theme";
import Button from "./Button";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";


const getGradient = (ctx, chartArea, color) => {
  const gradient = ctx.createLinearGradient(
    0,
    chartArea.bottom,
    0,
    chartArea.top
  );

  gradient.addColorStop(0, color + "00"); // transparent
  gradient.addColorStop(0.5, color + "55"); // mid glow
  gradient.addColorStop(1, color); // strong top

  return gradient;
};
// ✅ Theme-based background plugin
const backgroundPlugin = {
  id: "customCanvasBackgroundColor",
  beforeDraw: (chart) => {
    const ctx = chart.canvas.getContext("2d");
    ctx.save();
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = theme.colors.card;
    ctx.fillRect(0, 0, chart.width, chart.height);
    ctx.restore();
  }
};

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  backgroundPlugin
);

function Dashboard() {
  const [active, setActive] = useState("all");
  const [cpu, setCpu] = useState([]);
  const [memory, setMemory] = useState([]);
  const [disk, setDisk] = useState([]);
  const [labels, setLabels] = useState([]);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8082");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setCpu((prev) => [...prev.slice(-10), data.cpu]);
      setMemory((prev) => [...prev.slice(-10), data.memory]);
      setDisk((prev) => [...prev.slice(-10), data.disk]);
      setLabels((prev) => [
        ...prev.slice(-10),
        new Date().toLocaleTimeString()
      ]);

      // 🚨 ALERT
      if (data.cpu > 80) {
        setAlert("🔥 HIGH CPU USAGE!");
      } else {
        setAlert(null);
      }
    };

    return () => ws.close();
  }, []);

  // ✅ Common chart options (theme applied)
  const commonOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: theme.colors.text
        }
      }
    },
    scales: {
      x: {
        ticks: { color: theme.colors.text },
        grid: { color: "#555" }
      },
      y: {
        ticks: { color: theme.colors.text },
        grid: { color: "#555" },
        beginAtZero: true,
        max: 100
      }
    }
  };

  // ✅ Chart generator
  const chartData = (label, data, color) => ({
  labels,
  datasets: [
    {
      label,
      data,
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointRadius: 0,

      // 🔥 Gradient magic
      borderColor: (context) => {
        const { chart } = context;
        const { ctx, chartArea } = chart;
        if (!chartArea) return color;
        return getGradient(ctx, chartArea, color);
      },

      backgroundColor: (context) => {
        const { chart } = context;
        const { ctx, chartArea } = chart;
        if (!chartArea) return color + "22";
        return getGradient(ctx, chartArea, color);
      }
    }
  ]
});

  // ✅ Card Component (theme-based)
  const Card = ({ title, value, color }) => (
    <div
      style={{
        background: theme.colors.card,
        padding: "15px",
        borderRadius: "12px",
        width: "200px",
        textAlign: "center",
        color: theme.colors.text,
        border: `1px solid ${theme.colors.primary}30`
      }}
    >
      <h3>{title}</h3>
      <h2 style={{ color }}>{value ?? 0}%</h2>
    </div>
  );

  return (
    <div
      style={{
        background: theme.colors.background,
        minHeight: "100vh",
        padding: "20px",
        color: theme.colors.text
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        🚀 Real-Time Monitoring Dashboard
      </h1>

      {/* ALERT */}
      {alert && (
        <div
          style={{
            background: "#b91c1c",
            padding: "10px",
            textAlign: "center",
            margin: "20px",
            borderRadius: "8px",
            color: "white"
          }}
        >
          {alert}
        </div>
      )}

      {/* CARDS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        <Card title="CPU" value={cpu[cpu.length - 1]} color="#ff7b00" />
        <Card title="Memory" value={memory[memory.length - 1]} color="#c2410c" />
        <Card title="Disk" value={disk[disk.length - 1]} color="#facc15" />
      </div>

      {/* FILTER BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "20px"
        }}
      >
        <Button text="All" onClick={() => setActive("all")} />
        <Button text="CPU" onClick={() => setActive("cpu")} />
        <Button text="Memory" onClick={() => setActive("memory")} />
        <Button text="Disk" onClick={() => setActive("disk")} />
      </div>

      {/* GRAPHS */}
      <div
        style={{
          display: active === "all" ? "grid" : "block",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "30px"
        }}
      >
        {(active === "all" || active === "cpu") && (
          <Line
            data={chartData("CPU Usage", cpu, "#ff7b00")}
            options={commonOptions}
          />
        )}

        {(active === "all" || active === "memory") && (
          <Line
            data={chartData("Memory Usage", memory, "#c2410c")}
            options={commonOptions}
          />
        )}

        {(active === "all" || active === "disk") && (
          <Line
            data={chartData("Disk Usage", disk, "#facc15")}
            options={commonOptions}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;