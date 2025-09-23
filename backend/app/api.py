from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app import parser, classifier, filters  # use your modules

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can restrict to http://localhost:5173
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/packets")
def get_packets():
    # Example: return parsed packet list
    packets = [
        {"id": 1, "src": "192.168.0.1", "dst": "8.8.8.8", "protocol": "TCP", "size": 512},
        {"id": 2, "src": "10.0.0.5", "dst": "1.1.1.1", "protocol": "UDP", "size": 1024},
    ]
    return packets

@app.get("/analyze")
def analyze_packets():
    # You can integrate classifier/analyzer.py here
    return {"status": "analysis complete", "results": []}
