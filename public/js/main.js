// main.js
// Punto de entrada de la aplicación: inicializa comportamientos y conecta UI

import { obtenerDatosUsuarios } from './app.js';
import {  mostrarGaleria, validarFormulario, renderizarComentarios } from './ui.js';

async function iniciar() {
    const datos = await obtenerDatosUsuarios();
    console.log("usuarios: ", datos); // Verificar que los datos se han obtenido correctamente
    //mostrarusuarios(datos);
    mostrarGaleria(); // Cargar galería

    try {
        const respuestaComentarios = await fetch('/comentarios');
        if (respuestaComentarios.ok) {
            const comentarios = await respuestaComentarios.json();
            renderizarComentarios(comentarios);
        }
    } catch (error) {
        console.log('No se pudieron cargar comentarios existentes:', error);
    }

    const form = document.getElementById('form-comentario');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const esValido = validarFormulario(e);
        if (!esValido) {
            return;
        }

        const mensaje = document.getElementById('mensaje-texto').value;

        try {
            const respuesta = await fetch('/comentar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mensaje })
            });

            if (!respuesta.ok) {
                throw new Error('Error al enviar comentario');
            }

            const comentariosActualizados = await respuesta.json();
            renderizarComentarios(comentariosActualizados);
            form.reset();
        } catch (error) {
            console.error('No se pudo enviar el comentario', error);
        }
    });

    // Uso de localStorage para modo oscuro
    const body = document.body;
    const modoGuardado = localStorage.getItem("modo");
    if (modoGuardado === "oscuro") body.classList.add("oscuro");
    document.getElementById("modo").addEventListener("click", () => {
        body.classList.toggle("oscuro");
        const modo = body.classList.contains("oscuro") ? "oscuro" : "claro";
        localStorage.setItem("modo", modo);
    });

    // Uso de localStorage para guardar el nombre del usuario
    const nombre = localStorage.getItem("nombreUsuario");
    const saludo = document.getElementById("saludo");
    const nombreSaludo = document.getElementById("nombre-saludo");

    if (nombre) {
        document.getElementById('nombre').value = nombre;
        saludo.textContent = ` Bienvenido de nuevo, ${nombre}!`;
        nombreSaludo.textContent = nombre;
    }
    document.getElementById("guardar").addEventListener("click", () => {
        const valor = document.getElementById("nombre").value;
        if (!valor) return;
        localStorage.setItem("nombreUsuario", valor);
        saludo.textContent = ` Bienvenido de nuevo, ${valor}!`;
        nombreSaludo.textContent = valor;
    });



    // Galería de fotos
    /*const personajeOrden = [
        'ghostface', 'jigsaw', 'leatherface', 'chucky', 'michael', 'jason', 'jeepers', 'freddy', 'pinhead', 'pennywise'
    ];
    const contenedorGaleria = document.getElementById('contenedor-galeria');
    if (contenedorGaleria) {
        personajeOrden.forEach(personaje => {
            const div = document.createElement('div');
            div.className = 'galeria-item';

            const img = document.createElement('img');
            img.src = `assets/${personaje}.jpg`; // Asegúrate de tener estos archivos en la carpeta assets
            img.alt = personaje;
            img.onerror = () => { img.src = 'https://via.placeholder.com/300x170?text=No+disponible'; };

            const caption = document.createElement('p');
            caption.textContent = personaje;

            div.appendChild(img);
            div.appendChild(caption);
            contenedorGaleria.appendChild(div);
        });
    }*/

    // Simulación de navegación
    sessionStorage.setItem("paginaActual", "servicios");
    const pagina = sessionStorage.getItem("paginaActual");
    console.log("Navegando en:", pagina);
}

iniciar();


//console.log(formatearNombre(' atalaya studio ')); // "ATALAYA STUDIO"
