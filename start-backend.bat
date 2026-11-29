@echo off
cd /d "%~dp0backend"
echo Starting Learnify Spring Boot backend...
echo Make sure MySQL is running and application.properties has the correct password.
mvn spring-boot:run
pause
