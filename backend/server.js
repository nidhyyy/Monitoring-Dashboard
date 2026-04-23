const express = require("express");
const WebSocket = require("ws");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());


let history = [];
// WebSocket server
const wss = new WebSocket.Server({ port: 8082 });

let clients = [];

wss.on("connection", (ws) => {
    clients.push(ws);
    console.log("Client connected");
});

app.post("/metrics", (req, res) => {
    const data = req.body;

    console.log("🔥 Received:", data);

    // ✅ Create entry with timestamp
    const entry = {
        ...data,
        timestamp: new Date()
    };

    // ✅ Store in history
    history.push(entry);

    // ✅ Keep only last 20 minutes
    const cutoff = new Date(Date.now() - 20 * 60 * 1000);

    history = history.filter(item =>
        new Date(item.timestamp) > cutoff
    );

    // ✅ Send to WebSocket clients
    clients.forEach((client) => {
        if (client.readyState === 1) {
            client.send(JSON.stringify(entry));
        }
    });

    res.send("OK");
});

app.get("/history", (req, res) => {
    res.json(history);
});
app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(5000, () => {
    console.log("🚀 Server running on port 5000");
});