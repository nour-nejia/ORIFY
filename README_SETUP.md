# ORIFY Setup and Run Instructions

This project requires **Python 3.12** (or compatible version for Gurobi) and **Node.js**.

## Setup 
(I have already performed these steps for you, but if you need to reset:)
1. Run `setup.bat` to recreate the virtual environment and install dependencies.
   - Note: This script attempts to use `py -3.12` to create the virtual environment, as Gurobi requires a supported Python version.

## Running the Application
Double-click `run.bat` to start the application.
This will open two terminal windows:
1. **Backend**: FastAPI server running on http://localhost:8000
2. **Frontend**: Vite development server running on http://localhost:5173

## Troubleshooting
- If the backend fails to start, check if you have Python 3.12 installed and if Gurobi is compatible.
- If dependencies are missing, run `setup.bat` again.
