@echo off
setlocal

set "ROOT=%~dp0"

start "Backend - FastAPI" cmd /k "call conda activate base && cd /d "%ROOT%backend" && uvicorn main:app --reload"

start "Frontend - Vite" cmd /k "cd /d "%ROOT%frontend" && npm run dev"

endlocal
