// Módulo API: Se encarga de la comunicación con el servidor

export async function obtenerDatosUsuarios() {
    try {
        // Comunicación con la API usando Fetch. Y obtenemos la respuesta.
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
        //return URL.json();

        //Verificamos si la respuesta fue exitosa (200)
        if (!respuesta.ok) {
            throw new Error('Error al conectarse con la API.');
        }

        //Convertir a JSON y retornarmoos la repsuesta.
        const datos = await respuesta.json();
        return datos;
    } catch (error) {
        console.error('Falló la petición:', error);
        return []; // Array vacíoo en caso de error.
    }
}
