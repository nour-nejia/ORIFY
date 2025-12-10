@echo off
echo ==========================================
echo       Starting ORIFY Application
echo ==========================================

echo Starting Backend Server...
start "ORIFY Backend" cmd /k "cd backend & venv\Scripts\activate & uvicorn productionPL:app --reload --host 0.0.0.0 --port 8000"

echo Starting Frontend Server...
start "ORIFY Frontend" cmd /k "npm run dev"

echo ==========================================
echo Application is starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173 (check terminal for actual port)
echo ==========================================
