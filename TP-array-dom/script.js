/**
 * 1. Filtrar números pares de un array
 */


const numeros = [1, 2, 3, 4, 5, 6];
const pares = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    }
}

/**
 * 2. Eliminar elementos duplicados
 */

const repetidos = [1, 2, 2, 3, 4, 4, 5];
const unicos = [];

for (let i = 0; i < repetidos.length; i++) {
    let yaExiste = false;
    for (let j = 0; j < unicos.length; j++) {
        if (repetidos[i] === unicos[j]) {
            yaExiste = true;
            break;
        }
    }
    if (!yaExiste) {
        unicos.push(repetidos[i]);
    }
}

/**
 * 3. Ordenar un array de nombres alfabéticamente
 */

const nombres = ["Zaira", "Bernardo", "Ana"];

for (let i = 0; i < nombres.length; i++) {
    for (let j = 0; j < nombres.length - 1; j++) {
        if (nombres[j] > nombres[j + 1]) {
            let temporal = nombres[j];
            nombres[j] = nombres[j + 1];
            nombres[j + 1] = temporal;
        }
    }
}

/**
 * 4. Sumar todos los elementos
 */

const valores = [10, 20, 30];
let sumaTotal = 0;

for (let i = 0; i < valores.length; i++) {
    sumaTotal += valores[i];
}

/**
 * 5. Buscar un elemento (devolver índice o -1)
 */

const lista = ["Juan", "Marta", "Pedro"];
const buscar = "Marta";
let indiceEncontrado = -1;

for (let i = 0; i < lista.length; i++) {
    if (lista[i] === buscar) {
        indiceEncontrado = i;
        break; 
    }
}

/**
 * 1. Crear una lista dinámica
 */

const nombresLista = ["Lucas", "Elena", "Roberto"];
const listaUl = document.getElementById("miLista");

for (let i = 0; i < nombresLista.length; i++) {
    const li = document.createElement("li");
    li.innerText = nombresLista[i];
    listaUl.appendChild(li);
}

/**
 * 2. Modificar contenido por ID
 */

const miElemento = document.getElementById("tituloPrincipal");
miElemento.innerText = "Este es el nuevo texto";

/**
 * 3. Agregar y quitar clases
 */

const boton = document.getElementById("miBoton");
boton.onclick = function() {
    if (boton.classList.contains("activo")) {
        boton.classList.remove("activo");
    } else {
        boton.classList.add("activo");
    }
};

/**
 * 4. Formulario dinámico
 */

const datosFormulario = [];
const botonGuardar = document.getElementById("btnEnviar");

botonGuardar.onclick = function() {
    const inputVal = document.getElementById("nombreInput").value;
    datosFormulario.push(inputVal);
    
    document.getElementById("pantalla").innerText = "Lista: " + datosFormulario.join(", ");
};

/**
 * 5. Generación de tarjetas
 */

const productos = [
    { nombre: "Monitor", precio: 200 },
    { nombre: "Mouse", precio: 20 }
];
const contenedor = document.getElementById("tienda");

for (let i = 0; i < productos.length; i++) {
    contenedor.innerHTML += `
        <div class="card">
            <p>Producto: ${productos[i].nombre}</p>
            <p>Precio: $${productos[i].precio}</p>
        </div>
    `;
}




