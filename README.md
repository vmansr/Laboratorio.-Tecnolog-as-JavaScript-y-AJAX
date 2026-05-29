# Laboratorio de Tecnologias JavaScript y AJAX

Aplicacion web de practica para ejercicios de JavaScript y peticiones asincronas con AJAX nativo (XMLHttpRequest).

## Contenido del laboratorio

- Detector de palindromos
- Comparador de numeros
- Analizador de vocales (listado y conteo)
- Inspector de peticiones AJAX (estado, codigo HTTP, cabeceras y contenido)
- Ejemplos precargados para pruebas de palindromos y URLs con CORS

## Estructura

- app.js: logica principal de la aplicacion
- index.html: interfaz y estructura de la pagina
- styles.css: estilos visuales y responsivos

## Como ejecutar

### Opcion 1: Live Server (VS Code)

1. Abre la carpeta del proyecto en VS Code.
2. Haz clic derecho sobre index.html.
3. Selecciona Open with Live Server.

### Opcion 2: Servidor local con Python

```bash
python -m http.server 5500
```

Luego abre en el navegador:

```text
http://localhost:5500
```

## Notas sobre AJAX y CORS

- Algunas URLs externas pueden bloquear peticiones por politicas CORS.
- Para pruebas rapidas, usa los ejemplos incluidos en la interfaz (JSONPlaceholder, GitHub API, etc.).

## Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)
- XMLHttpRequest

## Autor

Victor Manuel
