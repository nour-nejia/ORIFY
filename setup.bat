@echo off
echo ==========================================
echo       ORIFY Project Setup Script
echo ==========================================

echo [1/4] Setting up Python Virtual Environment...
cd backend
if exist venv rmdir /s /q venv
py -3.12 -m venv venv
call venv\Scripts\activate

echo [2/4] Installing Backend Dependencies...
pip install -r requirements.txt

cd ..

echo [3/4] Installing Frontend Dependencies...
npm install

echo ==========================================
echo           Setup Complete!
echo ==========================================
echo You can now use run.bat to start the application.
