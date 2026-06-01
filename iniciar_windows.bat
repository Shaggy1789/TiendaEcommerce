@echo off
cls
echo =============================================
echo App de Pagos - Caso Herramientas
echo =============================================
echo.
if not exist venv (
    echo Creando entorno virtual...
    python -m venv venv
)
call venv\Scripts\activate
pip install -r requirements.txt
echo.
echo Abriendo app en http://127.0.0.1:5000
echo Cierra esta ventana para detener el servidor.
python app.py
pause
