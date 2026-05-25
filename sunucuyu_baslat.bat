@echo off
title Portfolyo Sunucusu (Node.js)
color 0A
cd /d "%~dp0"
echo Lutfen bekleyin, gerekli kurulumlar yapiliyor...
cmd /c npm install express cors --no-fund --no-audit
echo.
echo Sunucu baslatiliyor! Lutfen siteyi kullanirken bu siyah ekrani KAPATMAYIN.
echo.
cmd /k node server.js
pause