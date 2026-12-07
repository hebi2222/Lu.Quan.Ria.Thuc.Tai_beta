@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto python
node serve.mjs --open
goto done

:python
where python >nul 2>nul
if errorlevel 1 goto missing
python -c "from functools import partial; from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler; from threading import Timer; import webbrowser; server = ThreadingHTTPServer(('127.0.0.1', 8765), partial(SimpleHTTPRequestHandler, directory='dist')); print('Mo game tai http://127.0.0.1:8765/'); Timer(0.2, webbrowser.open, args=('http://127.0.0.1:8765/',)).start(); server.serve_forever()"
goto done

:missing
echo Can cai Node.js hoac Python 3 de chay ban web tren may.

:done
pause
