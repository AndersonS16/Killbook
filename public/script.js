//EJEMPLO 1: Consumir la ruta de saludo
async function obtenerSaludo() {
    try {
        const res = await fetch("http://localhost:3000/api/saludo");
        const data = await res.json();
        document.getElementById("mensaje").textContent = data.mensaje;
    } catch (err) {
        document.getElementById("mensaje").textContent = "Error: " + err;
        console.error(err);
    }
}
obtenerSaludo();

//EJEMPLO 2: Consumir la ruta de servicios
async function cargarServicios() {
    try {
        const res = await fetch("http://localhost:3000/api/servicios");
        const data = await res.json();
        const lista = document.getElementById("lista");
        lista.innerHTML = "";
        data.forEach(servicio => {
            const li = document.createElement("li");
            li.textContent = `${servicio.nombre} - $${servicio.precio}`;
            lista.appendChild(li);
        });
    } catch (err) {
        console.error(err);
    }
}
cargarServicios();

//EJEMPLO 3: Enviar datos de contacto
async function enviarFormulario() {
    try {
        const datos = {
            nombre: "Ana Pérez",
            email: "ana@correo.com",
            mensaje: "Interesada en un sitio web"
        };
        const res = await fetch("http://localhost:3000/api/contacto", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        const data = await res.json();
        console.log(data);
        document.getElementById("resultado-contacto").textContent = JSON.stringify(data);
    } catch (err) {
        console.error(err);
        document.getElementById("resultado-contacto").textContent = "Error: " + err;
    }
}
enviarFormulario();
