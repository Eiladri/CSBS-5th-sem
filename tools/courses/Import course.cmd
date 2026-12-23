@echo off
rem Drag a CSV file onto this icon to make a draft course. Needs Node.js.
cd /d "%~dp0"
node import.cjs %*
pause
