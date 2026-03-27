// Módulo UI: Se encarga de pintar en pantalla y validar formu


// Añadir al final de ui.js

export function mostrarGaleria() {
    const contenedor = document.getElementById('contenedor-galeria');

    const imagenes = [
        { src: 'assets/chucky.jpg', alt: 'Chucky' },
        { src: 'assets/jeepers.jpg', alt: 'The Creeper' },
        { src: 'assets/jigsaw.jpg', alt: 'Jigsaw' },
        { src: 'assets/pennywise.jpg', alt: 'Pennywise' },
        { src: 'assets/michael.jpg', alt: 'Michael Myers' },
        { src: 'assets/freddy.jpg', alt: 'Freddy Krueger' },
        { src: 'assets/ghostface.jpg', alt: 'Ghostface' },
        { src: 'assets/leatherface.jpg', alt: 'Leatherface' },
        { src: 'assets/jason.jpg', alt: 'Jason Voorhees' },
        { src: 'assets/pinhead.jpg', alt: 'Pinhead' }
    ];

    // Limpiamos el contenedor por si acaso se llama varias veces
    contenedor.innerHTML = '';

    imagenes.forEach(img => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6 mb-4';

        col.innerHTML = `
            <div class="card card-galeria shadow h-100">
                <img src="${img.src}" alt="${img.alt}" loading="lazy" class="img-fluid">
                <div class="p-3 text-center">
                    <h5 class="m-0" style="font-size: 0.9rem; letter-spacing: 1px;">${img.alt}</h5>
                </div>
                <div class="card-footer text-center">
                    <small class="text-muted">${img.alt}</small>
                </div>
            </div>
        `;
        contenedor.appendChild(col);
    });
}


export function renderizarComentarios(comentarios) {
    const contenedor = document.getElementById('lista-comentarios');
    contenedor.innerHTML = ''; // Limpiar lista

    comentarios.forEach(msg => {
        const div = document.createElement('div');
        div.className = 'alert alert-secondary   border-4 mb-2';
        div.textContent = msg; // Seguridad: evita XSS
        contenedor.appendChild(div);
    });
}

//Función para validar el formulario de comentarios
export function validarFormulario(evento) {
    //Obtener valores de los campos
    const mensaje = document.getElementById('mensaje-texto').value;

    //Vlidar campos
    if (!mensaje) {
        alert('Error: Campos vacíos. Asegúrate de que los campos estén completos.');
        return false;
    
    } else {
        alert('Comentario enviado correctamente.');
        return true;
    }
}