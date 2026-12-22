@echo off
cd /d "%~dp0"
python serve_course.py
if errorlevel 1 pause
