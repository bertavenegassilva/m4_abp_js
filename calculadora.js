// Lección 1-5: Fundamentos JS con prompt(), validaciones, modularización [web:19]

// 1. Función operaciones matemáticas (switch, validación división/NaN)
function calcular(operacion, num1, num2) {
    if (isNaN(num1) || isNaN(num2)) return "Error: Ingresa números válidos.";
    switch (operacion) {
        case "sumar": return num1 + num2;
        case "restar": return num1 - num2;
        case "multiplicar": return num1 * num2;
        case "dividir": return num2 !== 0 ? num1 / num2 : "Error: División por cero.";
        default: return "Operación inválida.";
    }
}

// 2. Filtrar arreglo (forEach alternativo a filter para básicos, while)
function filtrarNumerosMayores(arr, limite) {
    let resultado = [];
    let i = 0;
    while (i < arr.length) {
        if (arr[i] > limite) resultado.push(arr[i]);
        i++;
    }
    return resultado;
}

// 3. Objeto usuario con método (arreglo de objetos + forEach)
function crearUsuario(nombre, edad, ciudad) {
    return {
        nombre: nombre.trim(),
        edad: parseInt(edad),
        ciudad: ciudad.trim(),
        descripcion: function() {
            return `${this.nombre} tiene ${this.edad} años y vive en ${this.ciudad}.`;
        }
    };
}

// 4. Tabla multiplicar (for loop)
function tablaMultiplicar(numero) {
    let resultado = [];
    for (let i = 1; i <= 10; i++) {
        resultado.push(`${numero} x ${i} = ${numero * i}`);
    }
    return resultado;
}

// 5. Menú principal interactivo (do-while, if/else, prompt - cumple todos req.)
function menuPrincipal() {
    let opcion;
    do {
        opcion = prompt(`
Menú App Consola JS (CENSE M4):
1. Calculadora (sumar/restar/multiplicar/dividir)
2. Filtrar números > límite
3. Crear usuario (objeto)
4. Tabla multiplicar
5. Arreglo de usuarios (forEach)
0. Salir
Elige (0-5):`).trim();

        if (opcion === "1") {
            let op = prompt("Operación: sumar/restar/multiplicar/dividir").trim();
            let n1 = parseFloat(prompt("Número 1:"));
            let n2 = parseFloat(prompt("Número 2:"));
            console.log("Resultado:", calcular(op, n1, n2));
        } else if (opcion === "2") {
            let nums = [10, 25, 30, 5, 15, 40]; // Arreglo fijo, usuario da límite
            let limite = parseFloat(prompt("Límite para filtrar > :"));
            console.log("Números >", limite + ":", filtrarNumerosMayores(nums, limite));
        } else if (opcion === "3") {
            let nombre = prompt("Nombre:");
            let edad = prompt("Edad:");
            let ciudad = prompt("Ciudad (ej. Chicago):");
            let usuario = crearUsuario(nombre, edad, ciudad);
            console.log(usuario.descripcion());
        } else if (opcion === "4") {
            let num = parseInt(prompt("Número para tabla:"));
            console.log("Tabla:", tablaMultiplicar(num).join("\n"));
        } else if (opcion === "5") {
            // Arreglo de objetos + forEach
            let usuarios = [
                crearUsuario("Berta", 28, "Chicago"),
                crearUsuario("Sofía", 28, "Rosario")
            ];
            usuarios.forEach(u => console.log(u.descripcion()));
        } else if (opcion !== "0") {
            alert("Opción inválida.");
        }
    } while (opcion !== "0");
    console.log("¡App finalizada! Sube a GitHub.");
}

// Auto-inicio en consola (Lección 1)
console.log("App cargada. Clic botón o ejecuta menuPrincipal() en consola.");
