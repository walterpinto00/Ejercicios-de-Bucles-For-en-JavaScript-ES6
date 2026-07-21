// Ejercicio 1: Lista de 0 al valor tecleado
function ejercicio1() {
    let num = parseInt(prompt("Introduce un número entero:"));
    let lista = [];
    
    // Bucle clásico: Inicia en 0, termina cuando i es igual al número
    for (let i = 0; i <= num; i++) {
        lista.push(i);
    }
    document.getElementById("res1").innerText = lista.join(", ");
}

// Ejercicio 2: Cuenta atrás
function ejercicio2() {
    let num = parseInt(prompt("Introduce un número entero:"));
    let lista = [];
    
    // Bucle inverso: Inicia en el número, resta 1 en cada vuelta hasta 0
    for (let i = num; i >= 0; i--) {
        lista.push(i);
    }
    document.getElementById("res2").innerText = lista.join(", ");
}

// Ejercicio 3: Números pares
function ejercicio3() {
    let num = parseInt(prompt("Introduce un número:"));
    let lista = "";
    
    // Salta de 2 en 2 para obtener solo pares positivos
    for (let i = 0; i < num; i += 2) {
        lista += i + "\n";
    }
    alert(lista); // El ejercicio exige ventana alert
    document.getElementById("res3").innerText = lista;
}

// Ejercicio 4: Tabla de multiplicar
function ejercicio4() {
    let num = parseInt(prompt("Introduce un número para la tabla:"));
    let resultado = "";
    
    for (let i = 1; i <= 10; i++) {
        resultado += `${num} x ${i} = ${num * i}\n`;
    }
    document.getElementById("res4").innerText = resultado;
}

// Ejercicio 5: Divisibles con resto 2
function ejercicio5() {
    let num = parseInt(prompt("Introduce un número:"));
    let lista = [];
    
    for (let i = 0; i < num; i++) {
        // Validación con operador módulo (%)
        if (i % 3 === 2) {
            lista.push(i);
        }
    }
    console.log("Ejercicio 5:", lista.join(", ")); // El ejercicio exige console.log
    document.getElementById("res5").innerText = "Revisa la consola (F12). Lista: " + lista.join(", ");
}

// Ejercicio 6: Repetir una letra
function ejercicio6() {
    let letra = prompt("Introduce una letra:");
    let repeticiones = parseInt(prompt("Introduce el número de repeticiones:"));
    let resultado = "";
    
    for (let i = 0; i < repeticiones; i++) {
        resultado += letra;
    }
    document.getElementById("res6").innerText = resultado;
}

// Ejercicio 7: Contador en base 5
function ejercicio7() {
    let resultado = [];
    
    // Bucle anidado: El externo maneja la izquierda, el interno la derecha
    for (let izq = 0; izq <= 1; izq++) {
        for (let der = 0; der <= 4; der++) {
            resultado.push(`${izq}:${der}`);
        }
    }
    document.getElementById("res7").innerText = resultado.join(", ");
}

// Ejercicio 8: Triángulo de asteriscos
function ejercicio8() {
    let num = parseInt(prompt("Introduce el número de líneas:"));
    let textoVisual = "";
    let linea = "";
    
    for (let i = 1; i <= num; i++) {
        linea += "*"; // Acumula un asterisco más en cada iteración
        console.log(linea); // El ejercicio exige console.log
        textoVisual += linea + "\n";
    }
    document.getElementById("res8").innerText = textoVisual;
}

// Ejercicio 9: Suma de enteros positivos
function ejercicio9() {
    let num = parseInt(prompt("Introduce un número:"));
    let suma = 0;
    
    // Acumulador de valores
    for (let i = 0; i <= num; i++) {
        suma += i;
    }
    document.getElementById("res9").innerText = `Los números enteros de 0 a ${num} suman ${suma}`;
}

// Ejercicio 10: Media aritmética de 4 números
function ejercicio10() {
    let suma = 0;
    
    // Pide 4 números usando el mismo bucle
    for (let i = 1; i <= 4; i++) {
        suma += parseFloat(prompt(`Introduce el número ${i} de 4:`));
    }
    
    let media = suma / 4;
    document.getElementById("res10").innerText = `La media es ${media}`;
}