/**
 * ==========================================
 * BLOQUE 1: EJERCICIOS LÓGICOS JAVASCRIPT
 * ==========================================
 */

'use strict';

// Ajustamos a innerHTML para permitir que los estilos tipográficos internos (como las negritas) se rendericen de forma elegante
function setResultState(element, className, htmlContent) {
    element.className = `result-box ${className}`.trim();
    element.innerHTML = htmlContent;
}

// 1. Verificar si una cadena es Palíndromo
function verificarPalindromo() {
    const input = document.getElementById('input-palindromo').value;
    const resultBox = document.getElementById('res-palindromo');
    
    if (!input.trim()) {
        setResultState(resultBox, 'res-false', 'Por favor, ingresa un texto válido.');
        return;
    }

    // Normalizar: remover acentos, espacios y pasar a minúsculas
    const cadenaLimpia = input
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remueve acentos
        .replace(/[^a-z0-9]/g, "");     // Remueve espacios y caracteres especiales

    const cadenaInvertida = cadenaLimpia.split('').reverse().join('');

    if (cadenaLimpia === cadenaInvertida) {
        setResultState(resultBox, 'res-true', '¡Es palíndromo!');
    } else {
        setResultState(resultBox, 'res-false', 'No es palíndromo.');
    }
}

// 2. Determinar el mayor de dos números
function compararNumeros() {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const resultBox = document.getElementById('res-mayor');

    // CORREGIDO: Removida la 'P' intrusa de PisNaN
    if (Number.isNaN(n1) || Number.isNaN(n2)) {
        setResultState(resultBox, 'res-false', 'Ingresa ambos valores numéricos.');
        return;
    }

    if (n1 > n2) {
        setResultState(resultBox, 'res-highlight', `El mayor es: <strong>${n1}</strong>`);
    } else if (n2 > n1) {
        setResultState(resultBox, 'res-highlight', `El mayor es: <strong>${n2}</strong>`);
    } else {
        setResultState(resultBox, '', `Ambos números son iguales (<strong>${n1}</strong>)`);
    }
}

// 3 y 4. Extraer vocales y contar frecuencias de aparición
function analizarFrase() {
    const frase = document.getElementById('input-frase').value;
    const resLista = document.getElementById('res-vocales-lista');
    const resConteo = document.getElementById('res-vocales-conteo');

    if (!frase.trim()) {
        setResultState(resLista, 'res-false', 'Escribe algo...');
        setResultState(resConteo, '', '--');
        return;
    }

    // Definición de vocales (incluye mayúsculas y acentuadas)
    const mapaVocales = { 'a': 0, 'e': 0, 'i': 0, 'o': 0, 'u': 0 };
    const vocalesEncontradas = new Set();
    
    // Normalizar para simplificar la detección de claves
    const fraseNormalizada = frase.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    for (let char of fraseNormalizada) {
        if (mapaVocales.hasOwnProperty(char)) {
            mapaVocales[char]++;
            vocalesEncontradas.add(char);
        }
    }

    // Render 3: Listar cuáles aparecieron
    if (vocalesEncontradas.size > 0) {
        setResultState(resLista, 'res-highlight', `<strong>${Array.from(vocalesEncontradas).join(', ').toUpperCase()}</strong>`);
    } else {
        setResultState(resLista, 'res-false', 'No se encontraron vocales.');
    }

    // Render 4: Frecuencia de cada una
    let stringConteo = "";
    for (let vocal in mapaVocales) {
        stringConteo += `<strong>[${vocal.toUpperCase()}]:</strong> ${mapaVocales[vocal]} veces | `;
    }
    setResultState(resConteo, 'res-highlight', stringConteo.slice(0, -3)); // Remover el separador final
}


/**
 * ==========================================
 * BLOQUE 2: SOLUCIÓN COMPLETA AJAX NATIVO
 * ==========================================
 */

// Requerimiento AJAX 1: Al cargar la página, inyectar URL por defecto
window.addEventListener('DOMContentLoaded', () => {
    const inputPalindromo = document.getElementById('input-palindromo');
    const palEjemplos = document.getElementById('pal-ejemplos');
    const resPalindromo = document.getElementById('res-palindromo');
    const urlInput = document.getElementById('url-request');
    const urlEjemplos = document.getElementById('url-ejemplos');
    const btnPalindromo = document.getElementById('btn-palindromo');
    const btnPalEjemplo = document.getElementById('btn-pal-ejemplo');
    const btnComparar = document.getElementById('btn-comparar');
    const btnAnalizar = document.getElementById('btn-analizar');
    const btnEjemplo = document.getElementById('btn-ejemplo');
    const btnAjax = document.getElementById('btn-ajax');
    const ajaxEstado = document.getElementById('ajax-estado');
    const ajaxCodigo = document.getElementById('ajax-codigo');
    const ajaxCabeceras = document.getElementById('ajax-cabeceras');
    const ajaxContenido = document.getElementById('ajax-contenido');

    // Si corre en servidor local, deja una URL pública de prueba para facilitar validación.
    if (window.location.protocol === 'file:') {
        urlInput.value = '';
        urlInput.placeholder = 'Ejecuta en servidor local y escribe una URL HTTP/HTTPS';
    } else {
        urlInput.value = urlEjemplos.value;
        urlInput.placeholder = 'Escribe una URL HTTP/HTTPS válida';
    }

    btnPalindromo.addEventListener('click', verificarPalindromo);
    btnPalEjemplo.addEventListener('click', () => {
        inputPalindromo.value = palEjemplos.value;
        setResultState(resPalindromo, 'res-highlight', 'Ejemplo cargado. Presiona "Evaluar".');
    });

    palEjemplos.addEventListener('change', () => {
        if (!inputPalindromo.value.trim()) {
            inputPalindromo.value = palEjemplos.value;
        }
    });

    btnComparar.addEventListener('click', compararNumeros);
    btnAnalizar.addEventListener('click', analizarFrase);
    btnEjemplo.addEventListener('click', () => {
        urlInput.value = urlEjemplos.value;
        ajaxEstado.textContent = 'URL de ejemplo cargada';
        ajaxEstado.className = 'status-indicator state-1';
        ajaxCodigo.textContent = '--';
        ajaxCabeceras.textContent = 'Sin petición.';
        ajaxContenido.textContent = 'URL de ejemplo lista. Presiona "Mostrar Contenidos" para ejecutar AJAX.';
    });

    urlEjemplos.addEventListener('change', () => {
        if (!urlInput.value.trim()) {
            urlInput.value = urlEjemplos.value;
        }
    });
    btnAjax.addEventListener('click', ejecutarAjax);

    document.getElementById('input-palindromo').addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            verificarPalindromo();
        }
    });

    document.getElementById('input-frase').addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            analizarFrase();
        }
    });

    urlInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            ejecutarAjax();
        }
    });
});

function construirURLSegura(valor) {
    try {
        return new URL(valor, window.location.href).href;
    } catch (_) {
        return null;
    }
}

function actualizarEstadoAjax(elementoEstado, readyState, mapeoEstados) {
    elementoEstado.textContent = mapeoEstados[readyState] || 'Estado desconocido';

    if (readyState >= 1 && readyState <= 3) {
        elementoEstado.className = 'status-indicator state-1';
        return;
    }

    if (readyState === 4) {
        elementoEstado.className = 'status-indicator state-4';
        return;
    }

    elementoEstado.className = 'status-indicator state-0';
}

function mostrarCodigoEstado(codigoElemento, status, statusText) {
    codigoElemento.textContent = `${status} - ${statusText || 'Sin descripción'}`;

    if (status >= 200 && status < 300) {
        codigoElemento.style.backgroundColor = '#d1fae5';
        codigoElemento.style.color = '#065f46';
    } else {
        codigoElemento.style.backgroundColor = '#fef2f2';
        codigoElemento.style.color = '#991b1b';
    }
}

function normalizarRespuesta(xhr) {
    const contentType = (xhr.getResponseHeader('Content-Type') || '').toLowerCase();
    const body = xhr.responseText || '';

    if (contentType.includes('application/json')) {
        try {
            return JSON.stringify(JSON.parse(body), null, 2);
        } catch (_) {
            return body;
        }
    }

    return body;
}

function ejecutarAjax() {
    const urlRaw = document.getElementById('url-request').value;
    const url = construirURLSegura(urlRaw);
    const elContenido = document.getElementById('ajax-contenido');
    const elEstado = document.getElementById('ajax-estado');
    const elCodigo = document.getElementById('ajax-codigo');
    const elCabeceras = document.getElementById('ajax-cabeceras');
    const btnAjax = document.getElementById('btn-ajax');

    if (!urlRaw.trim() || !url) {
        elEstado.textContent = 'URL inválida';
        elEstado.className = 'status-indicator res-false';
        elCodigo.textContent = '--';
        elCabeceras.textContent = 'Sin petición.';
        elContenido.textContent = 'Por favor introduce una URL válida para continuar.';
        return;
    }

    if (window.location.protocol === 'file:' && /^https?:\/\//i.test(url)) {
        elEstado.textContent = 'Ejecución local detectada';
        elEstado.className = 'status-indicator res-false';
        elCodigo.textContent = '--';
        elCabeceras.textContent = 'Sin petición.';
        elContenido.textContent = 'Abre este proyecto con un servidor local (por ejemplo Live Server) para evitar bloqueos CORS en AJAX.';
        return;
    }

    const xhr = new XMLHttpRequest();
    xhr.timeout = 12000;

    btnAjax.disabled = true;
    btnAjax.textContent = 'Cargando...';

    elCodigo.textContent = '--';
    elCabeceras.textContent = 'Esperando cabeceras...';
    elContenido.textContent = 'Realizando petición...';

    const mapeoEstados = {
        0: "No iniciada (UNSENT)",
        1: "Conexión establecida con el servidor (OPENED)",
        2: "Petición recibida por el servidor (HEADERS_RECEIVED)",
        3: "Procesando / Descargando datos (LOADING)",
        4: "Completada (DONE)"
    };

    xhr.onreadystatechange = function() {
        actualizarEstadoAjax(elEstado, xhr.readyState, mapeoEstados);

        if (xhr.readyState === 4) {
            mostrarCodigoEstado(elCodigo, xhr.status, xhr.statusText || 'Información de estado');

            const cabeceras = xhr.getAllResponseHeaders();
            elCabeceras.textContent = cabeceras.trim() ? cabeceras : 'No se retornaron cabeceras (posible CORS o recurso local).';

            if (xhr.status >= 200 && xhr.status < 300) {
                elContenido.textContent = normalizarRespuesta(xhr);
            } else {
                elContenido.textContent = 'Error al descargar contenido. Código HTTP de respuesta erróneo.';
            }

            btnAjax.disabled = false;
            btnAjax.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Mostrar Contenidos';
        }
    };

    xhr.onerror = function() {
        elEstado.textContent = 'Error de red / Conexión rechazada';
        elEstado.className = 'status-indicator res-false';
        if (window.location.protocol === 'file:') {
            elContenido.textContent = 'Estás ejecutando el proyecto en file://. El navegador bloquea muchas peticiones AJAX por CORS en este modo. Abre el proyecto con un servidor local.';
        } else {
            elContenido.textContent = 'La URL destino no permitió la petición desde este origen (CORS) o cerró la conexión. Prueba con una API pública compatible, por ejemplo jsonplaceholder.typicode.com.';
        }
        elCodigo.textContent = '0 - Solicitud bloqueada por navegador o red';
        elCabeceras.textContent = 'Sin cabeceras (la respuesta no fue accesible por política del navegador).';
        btnAjax.disabled = false;
        btnAjax.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Mostrar Contenidos';
    };

    xhr.ontimeout = function() {
        elEstado.textContent = 'Tiempo de espera agotado';
        elEstado.className = 'status-indicator res-false';
        elCodigo.textContent = '408 - Timeout del cliente';
        elContenido.textContent = 'La solicitud excedió el tiempo máximo de espera (12s).';
        btnAjax.disabled = false;
        btnAjax.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Mostrar Contenidos';
    };

    xhr.open('GET', url, true);
    xhr.send();
}