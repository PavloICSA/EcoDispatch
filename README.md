# 🌍 EcoDispatch GEO
### *Real-Time Carbon-Aware Workload Orchestration*

**EcoDispatch GEO** is a high-performance, hybrid-architecture middleware designed to solve the "Green-Speed Paradox" in cloud computing. It dynamically routes data center workloads by performing a real-time, multi-objective optimization between **Network Latency (ms)** and **Grid Carbon Intensity (gCO2/kWh)**.



---

## 📖 The Problem
Data centers consume approximately **200-250 TWh** of electricity annually, contributing significantly to global CO2 emissions. Most cloud routing is currently "Location-Aware" or "Latency-Aware," but rarely **"Carbon-Aware."** When a developer triggers a compute task, standard load balancers might send it to a local server running on fossil fuels, even if a slightly more distant server running on 100% renewable energy is available with a negligible latency penalty.

## 💡 The Solution: "Follow the Wind" Computing
EcoDispatch GEO allows infrastructure to "breathe" with the planet. It utilizes a **C++17 Optimization Core** to calculate the most ethical route in sub-microsecond time, shifting workloads to regions where renewable energy production is currently peaking.

---

## 🏗 System Architecture

The project utilizes a **Hybrid Stack** to maximize both developer velocity and execution performance:

1.  **Frontend (React/Tailwind):** A high-fidelity dashboard for real-time telemetry visualization and strategy control.
2.  **Orchestrator (FastAPI):** An asynchronous Python gateway that handles real-time ICMP pings and grid data simulation.
3.  **Optimization Engine (C++17):** A compiled shared library that performs Min-Max normalization and weighted-sum scoring on global node data.
4.  **Bridge (Ctypes):** A foreign function interface (FFI) allowing Python to pass telemetry structures directly into C++ memory for zero-copy processing.



---

## ⚖️ Optimization Logic (The Weighted Sum Model)
The engine solves for the minimum "Badness Score" ($S$) for each server node by normalizing the data into a $0.0$ to $1.0$ range:

$$S = (\text{Normalized Carbon} \cdot \alpha) + (\text{Normalized Latency} \cdot \beta)$$

* **$\alpha$ (Carbon Weight):** Controlled by the user via the "Green-Priority" slider ($0.0$ to $1.0$).
* **$\beta$ (Latency Weight):** Calculated automatically as $1.0 - \alpha$.

This normalization ensures that the decision-making process is mathematically consistent across different units of measurement (Grams vs. Milliseconds), preventing one metric from dominating the other simply due to its scale.



---

## 🛠 Installation & Setup

### 1. Prerequisites
* Python 3.9+
* G++ (or Clang) for C++ compilation
* `pip3 install fastapi uvicorn ping3`

### 2. Compile the Optimization Core
The C++ core must be compiled as a shared library so the Python orchestrator can call it:

```bash
# For macOS (.dylib)
g++ -O3 -shared -std=c++17 -fPIC optimizer.cpp -o liboptimizer_v2.dylib

# For Linux (.so)
g++ -O3 -shared -std=c++17 -fPIC optimizer.cpp -o liboptimizer_v2.so
```

### 3. Launch the Backend
Because the system performs real-time ICMP pings to global servers, it requires raw socket permissions:

```bash
sudo python3 -m uvicorn main:app --reload
```

### 4. Launch the Frontend
```bash
npm install
npm run dev
```


___

## 🛡 Privacy & Ethics
- **Stateless by Design:** No user data or payload content is ever logged or inspected.
- **Infrastructure Only:** Optimization is performed strictly on metadata and environmental telemetry.
- **Ethical Constraints:** Designed to discourage "carbon-dumping" and promote transparency in the global cloud supply chain.



___

## 🏆 Hackathon Acknowledgments
- Developed for the **EnviroCast GEO Fyrthering the Future Hackathon 2026.**
- Tech Stack: **C++17, Python, FastAPI, React, Lucide.**
