@echo off
chcp 65001 >nul
cd /d "%~dp0"
where py >nul 2>nul && (py -3 server.py) || (python server.py)
if errorlevel 1 (
  echo.
  echo Python が見つかりません。https://www.python.org/ からインストールしてください。
  pause
)
