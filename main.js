// Simulador de inicio de sesión (continuación de la Pre-Entrega 3)
// Ahora los usuarios están en un array: sirve para entrar y se administra desde un menú

// ARRAY: usuarios que pueden iniciar sesión
const usuariosRegistrados = ["camila", "ana", "bruno", "lucia", "mateo"];

// Contraseña (la misma para todos) y cantidad máxima de intentos
const CLAVE = "coder";
const MAX_INTENTOS = 3;

// ----- FUNCIONES DEL INICIO DE SESIÓN -----

// ENTRADA: pide un dato y lo devuelve
function pedirDato(dato) {
    return prompt(`Ingresá ${dato}:`);
}

// PROCESO: devuelve el error, o un texto vacío si está todo bien
function validarAcceso(lista, usuario, clave) {
    if (!lista.includes(usuario)) {
        return "Usuario incorrecto.";
    } else if (clave !== CLAVE) {
        return "Contraseña incorrecta.";
    } else {
        return "";
    }
}

// PROCESO: calcula cuántos intentos quedan
const calcularRestantes = (maximo, usados) => maximo - usados;

// PROCESO: arma el aviso según los intentos que quedan
const armarAviso = function (error, restantes) {
    if (restantes === 0) {
        return `${error} Cuenta bloqueada por demasiados intentos.`;
    } else if (restantes === 1) {
        return `${error} Te queda 1 intento.`;
    } else {
        return `${error} Te quedan ${restantes} intentos.`;
    }
};

// SALIDA: muestra un mensaje en la consola y en una alerta
function mostrarMensaje(mensaje) {
    console.log(mensaje);
    alert(mensaje);
}

// ----- FUNCIONES DEL ARRAY DE USUARIOS -----

// Devuelve true si el nombre no está vacío ni repetido
const esNombreValido = (lista, nombre) => nombre !== null && nombre !== "" && !lista.includes(nombre);

// FOR...OF: recorre el array y muestra cada usuario
function listarUsuarios(lista) {
    let texto = `--- Usuarios registrados: ${lista.length} ---`;
    for (const usuario of lista) {
        texto = texto + `\nUsuario: ${usuario}`;
    }
    mostrarMensaje(texto);
}

// PUSH: agrega un usuario al final
function registrarUsuario(lista) {
    const nuevo = pedirDato("el nombre del nuevo usuario");

    if (esNombreValido(lista, nuevo)) {
        lista.push(nuevo);
        mostrarMensaje(`Se ha registrado el usuario: ${nuevo}`);
    } else {
        mostrarMensaje("No se registró: el nombre está vacío o ya existe.");
    }
}

// POP: elimina el último usuario registrado (siempre queda al menos uno)
function eliminarUltimo(lista) {
    if (lista.length > 1) {
        const eliminado = lista.pop();
        mostrarMensaje(`Se ha eliminado el usuario: ${eliminado}`);
    } else {
        mostrarMensaje("No se puede eliminar: tiene que quedar al menos un usuario.");
    }
}

// INCLUDES + INDEXOF + SPLICE: busca un usuario y reemplaza su nombre
function modificarUsuario(lista) {
    const buscado = pedirDato("el usuario que querés buscar");

    if (lista.includes(buscado)) {
        const posicion = lista.indexOf(buscado);
        mostrarMensaje(`"${buscado}" está registrado en la posición ${posicion}.`);

        const nuevo = pedirDato(`el nuevo nombre para ${buscado}`);
        if (esNombreValido(lista, nuevo)) {
            lista.splice(posicion, 1, nuevo);
            mostrarMensaje(`Se ha cambiado "${buscado}" por "${nuevo}".`);
        } else {
            mostrarMensaje("No se modificó: el nombre está vacío o ya existe.");
        }
    } else {
        mostrarMensaje("Ese usuario no está registrado.");
    }
}

// MENÚ: se repite hasta que el usuario elige 0 o aprieta Cancelar
function administrarUsuarios(lista) {
    let opcion = "";

    while (opcion !== "0" && opcion !== null) {
        opcion = prompt(`Usuarios registrados: ${lista.length}\n\n1 - Ver usuarios\n2 - Registrar un usuario\n3 - Eliminar el último usuario\n4 - Buscar y modificar un usuario\n0 - Cerrar sesión`);

        if (opcion === "1") {
            listarUsuarios(lista);
        } else if (opcion === "2") {
            registrarUsuario(lista);
        } else if (opcion === "3") {
            eliminarUltimo(lista);
        } else if (opcion === "4") {
            modificarUsuario(lista);
        } else if (opcion !== "0" && opcion !== null) {
            mostrarMensaje("Opción inválida. Elegí 1, 2, 3, 4 o 0.");
        }
    }

    mostrarMensaje("Cerraste sesión.");
}

// ----- SIMULADOR -----

let intentos = 0;
let acceso = false;

// Se repite hasta 3 intentos o hasta que el acceso sea correcto
while (intentos < MAX_INTENTOS && !acceso) {
    const usuarioIngresado = pedirDato("tu usuario");
    const claveIngresada = pedirDato("tu contraseña");
    const error = validarAcceso(usuariosRegistrados, usuarioIngresado, claveIngresada);

    if (error === "") {
        acceso = true;
        mostrarMensaje(`¡Bienvenida/o, ${usuarioIngresado}! Ingresaste correctamente.`);
    } else {
        intentos++;
        const restantes = calcularRestantes(MAX_INTENTOS, intentos);
        const aviso = armarAviso(error, restantes);
        mostrarMensaje(aviso);
    }
}

// Solo se administran los usuarios si el acceso fue correcto
if (acceso) {
    administrarUsuarios(usuariosRegistrados);
}
