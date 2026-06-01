# App de Pagos — De error a solución

Aplicación web local hecha con Python Flask. Es solo front-end/simulación, sin base de datos y sin conexiones reales a Jira, Slack, GitHub o Confluence.

## Qué demuestra

- Pantalla de inicio de sesión simulada.
- App de pagos con selección de producto y formulario de pago.
- Simulación del error: “La app se cierra al pagar”.
- Registro simulado del Bug en Jira.
- Notificación simulada en Slack.
- Resolución simulada en GitHub con rama `fix/error-pago` y commit con ID del ticket.
- Documentación simulada en Confluence.
- Trazabilidad del flujo completo.

## Cómo ejecutar

1. Abre una terminal dentro de esta carpeta.
2. Crea el entorno virtual:

```bash
python -m venv venv
```

3. Activa el entorno virtual.

En Windows:

```bash
venv\Scripts\activate
```

En Mac/Linux:

```bash
source venv/bin/activate
```

4. Instala dependencias:

```bash
pip install -r requirements.txt
```

5. Ejecuta la app:

```bash
python app.py
```

6. Abre en el navegador:

```text
http://127.0.0.1:5000
```

## Nota

Todo es visual y local. Los botones solo simulan acciones para demostrar el flujo de trabajo del documento escolar.
