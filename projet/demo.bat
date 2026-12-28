@echo off
setlocal
cd /d "%~dp0"
if not exist bin\memoire.exe call compiler.bat
if not exist bin\memoire.exe goto fin
bin\memoire.exe
echo.
choice /c ON /m "Generer ou remplacer paysage.bmp (O/N)"
if errorlevel 2 goto fin
bin\memoire.exe --image
:fin
pause
