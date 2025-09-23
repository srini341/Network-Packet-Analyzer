from fastapi import FastAPI, WebSocket
from fastapi.responses import HTMLResponse
import asyncio
import json
import random
import time

app = FastAPI()
clients = []

# Root route
@app.get("/", response_class=HTMLResponse)
async def root():
    return "<h1>Packet Analyzer Backend Running 🚀</h1>"

# WebSocket endpoint
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    clients.append(websocket)
    try:
        while True:
            await asyncio.sleep(1)
    except:
        clients.remove(websocket)

# Mock packet generator
async def mock_packet_generator():
    protocols = ["TCP", "UDP", "ICMP"]
    while True:
        data = {
            "time": time.strftime("%H:%M:%S"),
            "src": f"192.168.1.{random.randint(1, 255)}",
            "dst": f"10.0.0.{random.randint(1, 255)}",
            "proto": random.choice(protocols),
            "len": random.randint(40, 1500),
        }

        # Send to all connected WebSocket clients
        for client in clients:
            try:
                await client.send_text(json.dumps(data))
            except:
                clients.remove(client)

        await asyncio.sleep(1)  # simulate 1 packet per second

# Start mock generator on startup
@app.on_event("startup")
async def startup_event():
    asyncio.create_task(mock_packet_generator())
