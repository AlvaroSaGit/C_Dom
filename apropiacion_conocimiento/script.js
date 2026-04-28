// seleccionamos los elementos usando los ids exactos del html
const formulario = document.getElementById('registro-form');
const areaImpresion = document.getElementById('resultado-impresion');

// escuchamos el evento submit cuando se pulsa el boton
formulario.addEventListener('submit', (e) => {
    e.preventDefault(); // evita que la pagina se recargue

    // capturamos los valores de los cuadros de texto
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;

    // imprimimos el resultado en el div vacio
    areaImpresion.innerHTML = `
        <div class="tarjeta-datos">
            <h3>datos registrados:</h3>
            <p><strong>nombre completo:</strong> ${nombre} ${apellido}</p>
            <p><strong>estado:</strong> procesado correctamente</p>
        </div>
    `;

    // limpiamos el formulario para el siguiente registro
    formulario.reset();
});

// ¿que elemento del dom estas seleccionando?

// estoy seleccionando el formulario principal (registro-form), los 
// cuadros de texto donde el usuario escribe (nombre y apellido), y el 
// contenedor vacio donde va a aparecer el mensaje final (resultado-impresion).

// ¿que evento provoca el cambio en la pagina?

// el evento submit. este se activa justo cuando el usuario hace 
// clic en el boton de enviar para procesar los datos del formulario.

// ¿que nuevo elemento se crea?

// usando la propiedad innerHTML, se crea de forma dinamica un 
// bloque de codigo html que contiene un div con un titulo y unos 
// parrafos donde van el nombre y el apellido.

// ¿donde se inserta ese elemento dentro del dom?

// se inserta en la parte inferior de la pagina, especificamente 
// dentro del div vacio que preparamos con el id resultado-impresion.