# Operations Research Optimization Platform

A modern, full-stack web application for solving complex optimization problems using advanced mathematical programming techniques. Built with React, FastAPI, and Gurobi Optimizer.

![Platform Preview](https://img.shields.io/badge/Status-Production-green)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 🚀 Quick Start

### Prerequisites

Before running the application, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/)
- **Gurobi Optimizer** (v10.0 or higher) - [Download](https://www.gurobi.com/)
- **Gurobi License** - Required for optimization

### Running the Website

#### 1. Backend Server (FastAPI + Gurobi)

Navigate to the backend directory and start the server:

```bash
cd backend
.\venv\Scripts\activate          # Activate virtual environment (Windows)
# source venv/bin/activate       # For Linux/Mac
uvicorn productionPL:app --reload
```

The backend server will start at: **http://localhost:8000**

**API Documentation:** http://localhost:8000/docs

#### 2. Frontend Development Server (React + Vite)

In a new terminal, navigate to the project root and start the frontend:

```bash
npm run dev
```

The frontend will start at: **http://localhost:5173**

---

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Available Solvers](#-available-solvers)
- [API Reference](#-api-reference)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Development](#-development)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Capabilities

- **5 Specialized Optimization Solvers**
  - Production Planning
  - Evacuation/Transport Optimization
  - Shift Scheduling
  - Mission Scheduling
  - Network Routing

- **Modern UI/UX**
  - Glassmorphism design
  - Smooth animations with Framer Motion
  - Responsive layout for all devices
  - Dark theme optimized for extended use

- **Real-time Optimization**
  - Fast solver response times
  - Live result visualization
  - Interactive parameter adjustment

- **Comprehensive Visualization**
  - Gantt charts for scheduling
  - Bar charts for production
  - Network flow diagrams
  - Calendar views for shift assignments

---

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Home Page  │  │   Solvers    │  │   Results    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP/REST API
                         ▼
┌─────────────────────────────────────────────────────────┐
│                  Backend (FastAPI)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   API Routes │  │  Validation  │  │   Solvers    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │    Gurobi    │
                  │  Optimizer   │
                  └──────────────┘
```

### Technology Stack

**Frontend:**
- React 18
- Vite (Build tool)
- React Router DOM (Navigation)
- Framer Motion (Animations)
- Recharts (Data visualization)
- Axios (HTTP client)
- Lucide React (Icons)
- Tailwind CSS (Styling)

**Backend:**
- FastAPI (Web framework)
- Pydantic (Data validation)
- Gurobi Python API (Optimization)
- Uvicorn (ASGI server)

---

## 📦 Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Website
```

### Step 2: Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Step 3: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate          # Windows
# source venv/bin/activate       # Linux/Mac

# Install Python dependencies
pip install fastapi uvicorn pydantic gurobipy

# Start backend server
uvicorn productionPL:app --reload
```

### Step 4: Gurobi License

Ensure you have a valid Gurobi license installed:

```bash
# Check Gurobi installation
python -c "import gurobipy; print(gurobipy.gurobi.version())"
```

---

## 🎯 Available Solvers

### 1. Production Optimizer

**Description:** Optimize resource allocation to maximize profit under constraints.

**Use Cases:**
- Manufacturing planning
- Resource allocation
- Profit maximization

**Input Parameters:**
- Resources (name, available quantity)
- Products (name, profit, resource requirements)

**Output:**
- Optimal production quantities
- Total profit
- Resource utilization

**Example:**
```json
{
  "produits": ["Widget A", "Widget B"],
  "ressources": ["Steel", "Plastic"],
  "profit": {"Widget A": 120, "Widget B": 90},
  "besoins": {
    "Widget A": {"Steel": 5, "Plastic": 3},
    "Widget B": {"Steel": 3, "Plastic": 4}
  },
  "disponibilite": {"Steel": 500, "Plastic": 300}
}
```

---

### 2. Evacuation Optimizer

**Description:** Maximize evacuation flow while minimizing time in network scenarios.

**Use Cases:**
- Emergency evacuation planning
- Traffic flow optimization
- Supply chain logistics

**Input Parameters:**
- Sources (nodes with supply)
- Sinks (destination nodes)
- Edges (capacity, cost, time)

**Output:**
- Maximum flow achieved
- Optimal routing paths
- Total evacuation time

---

### 3. Shift Scheduling

**Description:** Optimize staff hiring and scheduling to minimize costs while meeting demand.

**Use Cases:**
- Workforce planning
- Hospital staffing
- Retail scheduling

**Input Parameters:**
- Candidates (hiring cost, availability, shift preferences)
- Days of the week
- Shift types (Matin: 8AM-2PM, Garde: 2PM-8AM)
- Demand per shift

**Output:**
- Hired employees
- Weekly schedule (calendar view)
- Total hiring cost
- Shift assignments

---

### 4. Mission Scheduling

**Description:** Schedule missions with resource constraints, deadlines, and priorities.

**Use Cases:**
- Military operations planning
- Project scheduling
- Task assignment

**Input Parameters:**
- Missions (duration, priority, deadline, resource requirements)
- Resources (available quantities)
- Time horizon

**Output:**
- Gantt chart visualization
- Scheduled missions
- Resource utilization
- Unscheduled missions (if any)

---

### 5. Network Routing

**Description:** Optimize network routing with cost and latency minimization.

**Use Cases:**
- Data center routing
- Telecommunications
- Network design

**Input Parameters:**
- Nodes (source, destination)
- Edges (capacity, cost, latency)
- Demand
- Optimization objective (cost/latency/multi-criteria)

**Output:**
- Flow distribution
- Main routing paths
- Total cost and latency
- Network utilization

---

## 📡 API Reference

### Base URL

```
http://localhost:8000
```

### Endpoints

#### 1. Production Solver

```http
POST /api/solve/production
Content-Type: application/json

{
  "produits": ["Product A", "Product B"],
  "ressources": ["Resource 1", "Resource 2"],
  "profit": {"Product A": 50, "Product B": 40},
  "besoins": {
    "Product A": {"Resource 1": 2, "Resource 2": 4},
    "Product B": {"Resource 1": 3, "Resource 2": 3}
  },
  "disponibilite": {"Resource 1": 100, "Resource 2": 90}
}
```

**Response:**
```json
{
  "status": "optimal",
  "solution": {"Product A": 20.0, "Product B": 15.0},
  "profit": 1600.0
}
```

#### 2. Evacuation Solver

```http
POST /api/solve/evacuation
Content-Type: application/json

{
  "sources": {"0": 100},
  "sinks": [3],
  "edges": [
    {"from_node": 0, "to_node": 1, "capacity": 50, "cost": 10, "time": 5},
    {"from_node": 1, "to_node": 3, "capacity": 60, "cost": 15, "time": 3}
  ]
}
```

#### 3. Shift Scheduling

```http
POST /api/solve/shift-scheduling
Content-Type: application/json

{
  "candidates": [
    {
      "name": "Alice",
      "hiring_cost": 1000,
      "availability": {...},
      "shift_preferences": {...}
    }
  ],
  "days": ["Lundi", "Mardi", ...],
  "shifts": ["Matin", "Garde"],
  "demand": {...}
}
```

#### 4. Mission Scheduling

```http
POST /api/solve/job-scheduling
Content-Type: application/json

{
  "missions": [
    {
      "id": "Alpha",
      "duration": 4,
      "priority": 100,
      "deadline": 12,
      "resources": {"troops": 8, "vehicles": 3}
    }
  ],
  "resources": {"troops": 20, "vehicles": 8},
  "horizon": 24
}
```

#### 5. Network Routing

```http
POST /api/solve/network-routing
Content-Type: application/json

{
  "num_nodes": 5,
  "edges": [
    {"source": 0, "dest": 1, "capacity": 100, "cost": 10, "latency": 5}
  ],
  "demand": 50,
  "objective_type": 0
}
```

---

## 📁 Project Structure

```
Website/
├── backend/
│   ├── productionPL.py          # Main FastAPI application
│   ├── venv/                    # Python virtual environment
│   └── README.md                # Backend documentation
│
├── src/
│   ├── components/
│   │   ├── Layout.jsx           # Main layout wrapper
│   │   └── Navbar.jsx           # Navigation bar
│   │
│   ├── pages/
│   │   ├── Home.jsx             # Landing page
│   │   ├── ProblemSelector.jsx  # Solver selection page
│   │   ├── ProductionSolver.jsx # Production optimizer
│   │   ├── EvacuationSolver.jsx # Evacuation optimizer
│   │   ├── ShiftScheduler.jsx   # Shift scheduling
│   │   ├── JobScheduler.jsx     # Mission scheduling
│   │   ├── NetworkRouter.jsx    # Network routing
│   │   └── About.jsx            # About page
│   │
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
│
├── public/                      # Static assets
├── package.json                 # Node dependencies
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS config
└── README.md                    # This file
```

---

## 🛠️ Technologies Used

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI framework |
| Vite | 5.4.11 | Build tool |
| React Router DOM | 7.1.1 | Routing |
| Framer Motion | 11.15.0 | Animations |
| Recharts | 2.15.0 | Charts |
| Axios | 1.7.9 | HTTP client |
| Tailwind CSS | 3.4.17 | Styling |
| Lucide React | 0.469.0 | Icons |

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| FastAPI | Latest | Web framework |
| Pydantic | Latest | Data validation |
| Gurobi | 10.0+ | Optimization |
| Uvicorn | Latest | ASGI server |

---

## 💻 Development

### Available Scripts

**Frontend:**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

**Backend:**
```bash
uvicorn productionPL:app --reload    # Development server
uvicorn productionPL:app             # Production server
python -m pytest                     # Run tests (if configured)
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Frontend
VITE_API_URL=http://localhost:8000

# Backend
GUROBI_HOME=/path/to/gurobi
GRB_LICENSE_FILE=/path/to/gurobi.lic
```

### Code Style

- **Frontend:** ESLint + Prettier
- **Backend:** PEP 8 (Python style guide)
- **Commits:** Conventional Commits format

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Gurobi License Error

**Problem:** `GurobiError: No Gurobi license found`

**Solution:**
```bash
# Check license file location
echo $GRB_LICENSE_FILE

# Verify license is valid
gurobi_cl --license
```

#### 2. Port Already in Use

**Problem:** `Error: Port 5173 is already in use`

**Solution:**
```bash
# Kill process on port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

#### 3. Module Not Found

**Problem:** `ModuleNotFoundError: No module named 'gurobipy'`

**Solution:**
```bash
# Ensure virtual environment is activated
.\venv\Scripts\activate

# Reinstall dependencies
pip install -r requirements.txt
```

#### 4. CORS Errors

**Problem:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Ensure backend is running on port 8000
- Check FastAPI CORS middleware configuration
- Verify frontend is making requests to correct URL

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Write clear, descriptive commit messages
- Add tests for new features
- Update documentation as needed
- Follow existing code style
- Ensure all tests pass before submitting PR

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **YNour Nejia Slim , Rayen Hanafi , Sonia Mejri , Zaineb Kchaou , Mariem Daoud** - 

---

## 🙏 Acknowledgments

- Gurobi Optimization for providing the optimization engine
- React team for the excellent frontend framework
- FastAPI team for the modern Python web framework
- All contributors and users of this platform

---

## 📞 Support

For support, email nournejia.slim.com or open an issue in the repository.

---

## 🗺️ Roadmap

### Planned Features

- [ ] User authentication and authorization
- [ ] Save and load optimization scenarios
- [ ] Export results to PDF/Excel
- [ ] Real-time collaboration
- [ ] Additional solver types
- [ ] Mobile app version
- [ ] Cloud deployment guide
- [ ] Docker containerization

---

**Last Updated:** December 2025

**Version:** 1.0.0
