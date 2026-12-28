@echo off
setlocal
cd /d "%~dp0"
if not exist bin mkdir bin
g++ -std=c++14 -Wall -Wextra -Wpedantic -O2 -static -Isrc -I. src/main.cpp src/atelier/Atelier.cpp src/paysage/Paysage.cpp src/suivi/Suivi.cpp src/trame/Trame.cpp tests/Scenarios.cpp -o bin/memoire.exe
if errorlevel 1 exit /b 1
echo Compilation terminee. Lancez .\bin\memoire.exe
