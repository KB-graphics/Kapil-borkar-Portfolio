@echo off
cd /d "%~dp0"
where py >nul 2>nul && (py -3 sync_gallery.py) || (python sync_gallery.py)
pause
