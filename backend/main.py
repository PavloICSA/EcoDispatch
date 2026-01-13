import ctypes
import os
import random
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from ping3 import ping

# --- C++ CONFIGURATION ---
class NodeData(ctypes.Structure):
    _pack_ = 1
    _fields_ = [
        ("id", ctypes.c_int),
        ("carbon_intensity", ctypes.c_double),
        ("latency_ms", ctypes.c_double)
    ]

lib_path = os.path.abspath("./liboptimizer_v2.dylib")
try:
    eco_lib = ctypes.CDLL(lib_path)
    eco_lib.find_optimal_node.argtypes = [
        ctypes.POINTER(NodeData), ctypes.c_int, ctypes.c_double, ctypes.c_double
    ]
    eco_lib.find_optimal_node.restype = ctypes.c_int
except OSError:
    print("❌ ERROR: Could not load C++ library. Ensure liboptimizer_v2.dylib exists.")

# --- FASTAPI APP ---
app = FastAPI()
app.add_middleware(
    CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"],
)

# --- REAL-WORLD DATA MAPPING ---
REAL_WORLD_NODES = {
    1: {"name": "Sweden", "host": "kth.se", "base_carbon": 15},
    2: {"name": "USA East", "host": "aws.amazon.com", "base_carbon": 410},
    3: {"name": "France", "host": "amazon.fr", "base_carbon": 55},
    4: {"name": "Germany", "host": "amazon.de", "base_carbon": 350},
    5: {"name": "UK", "host": "bbc.co.uk", "base_carbon": 220},
    6: {"name": "Singapore", "host": "nus.edu.sg", "base_carbon": 490},
    7: {"name": "Canada", "host": "amazon.ca", "base_carbon": 35},
    8: {"name": "Australia", "host": "gov.au", "base_carbon": 620},
}

class DispatchRequest(BaseModel):
    green_priority: float 

@app.post("/route")
async def route_workload(request: DispatchRequest):
    print(f"\n--- 🌍 DISPATCH REQUEST (Priority: {request.green_priority}) ---")
    
    live_nodes_list = []
    ui_nodes_update = []
    
    # 1. FETCH REAL DATA
    for node_id, data in REAL_WORLD_NODES.items():
        # A. Measure Real Latency
        try:
            rtt = ping(data["host"], unit='ms', timeout=0.8)
            # Fix for 0.0ms or None: Ensure failed pings are penalized, not rewarded
            if rtt is None or rtt <= 0: 
                rtt = random.uniform(250.0, 400.0) 
        except:
            rtt = 300.0

        # B. Simulate Live Carbon (+/- 15% variance)
        variance = random.uniform(0.85, 1.15) 
        live_carbon = data["base_carbon"] * variance

        print(f"Node {node_id} ({data['name']}): {live_carbon:.1f}g | {rtt:.1f}ms")
        
        live_nodes_list.append(NodeData(node_id, live_carbon, rtt))
        ui_nodes_update.append({
            "id": node_id,
            "carbon": round(live_carbon, 1),
            "latency": round(rtt, 1)
        })

    # 2. PREPARE C++ PAYLOAD
    count = len(live_nodes_list)
    c_node_array = (NodeData * count)(*live_nodes_list)

    # 3. SET WEIGHTS
    alpha = float(request.green_priority)      
    beta = float(1.0 - request.green_priority) 

    # 4. RUN OPTIMIZATION
    winner_id = eco_lib.find_optimal_node(c_node_array, count, alpha, beta)
    
    # 5. CALCULATE STATS FOR FRONTEND
    worst_carbon = max(n.carbon_intensity for n in live_nodes_list)
    winner_stats = next(n for n in live_nodes_list if n.id == winner_id)

    print(f"🏆 WINNER: Node {winner_id}")

    return {
        "recommended_node_id": winner_id,
        "worst_case_carbon": worst_carbon,
        "live_stats": {
            "carbon": winner_stats.carbon_intensity,
            "latency": winner_stats.latency_ms
        },
        "all_nodes": ui_nodes_update # Optional: Use this to update all UI cards
    }