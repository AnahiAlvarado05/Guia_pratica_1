// 1. Calcular el promedio de 5 números
// Bosquejo:
// Entrada: num1, num2, num3, num4, num5 (se leen) = 4, 8, 15, 23, 42
// Proceso: leer los 5 num; calcular el promedio de los 5 números
// Salida: mostrar el promedio

function promedios(num1, num2, num3, num4, num5) {
    let promedio = (num1 + num2 + num3 + num4 + num5) / 5; // cálculo del promedio
    console.log(`N° 1: ${num1}`);
    console.log(`N° 2: ${num2}`);
    console.log(`N° 3: ${num3}`);
    console.log(`N° 4: ${num4}`);
    console.log(`N° 5: ${num5}`);
    console.log(`Promedio = ${promedio}`);
}

// 2. Contar cuántos de 5 números son impares
// Bosquejo:
// Entrada: num1, num2, num3, num4, num5 (se leen) = 2, 5, 7, 8, 10
// Proceso: leer los 5 num; contar cuántos de los 5 números son impares
// Salida: mostrar la cantidad de números impares

function contarimpares(num1, num2, num3, num4, num5) {
    let nums = [num1, num2, num3, num4, num5];
    let contador = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] % 2 !== 0) contador++; // % = operador mod ; !== = operador diferente de
    }
    console.log(`Cantidad de impares = ${contador}`);
}

// 3. Leer 5 edades y contar cuántos son mayores de edad
// Bosquejo:
// Entrada: edad1, edad2, edad3, edad4, edad5 (se leen) = 15, 22, 18, 30, 12
// Proceso: leer las 5 edades; contar cuántas de las 5 edades son mayores o iguales a 18
// Salida: mostrar la cantidad de mayores de edad

function mayoresedad(edad1, edad2, edad3, edad4, edad5) {
    let edades = [edad1, edad2, edad3, edad4, edad5];
    let contador = 0;
    for (let i = 0; i < edades.length; i++) {
        if (edades[i] >= 18) contador++; // edades [i] = toma los elementos del arreglo 
    }
    console.log(`Mayores de edad: ${contador}`);
}

// 4. Buscar un valor en 4 números
// Bosquejo:
// Entrada: num1, num2, num3, num4 (se leen) = 4, 8, 15, 23 ; valor (se lee) = 15
// Proceso: leer los 4 num; verificar si el valor a buscar está entre los 4 números
// Salida: mostrar si el valor existe o no

function buscarvalor(num1, num2, num3, num4, valor) {
    let nums = [num1, num2, num3, num4]; // guardamos los números en un arreglo
    let existe = false; // variable para marcar si se encuentra el valor

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === valor) {
            existe = true; // lo encontramos
            break; // ya no seguimos buscando
        }
    }

    if (existe) {
        console.log(`El valor ${valor} sí existe.`);
    } else {
        console.log(`El valor ${valor} no existe.`);
    }
}

// 5. Concatenar 3 palabras
// Bosquejo:
// Entrada: palabra1, palabra2, palabra3 (se leen) = "Me", "gusta", "programar"
// Proceso: leer las 3 palabras; concatenar las 3 palabras en una sola frase
// Salida: mostrar la frase resultante

function concatenarpalabras(palabra1, palabra2, palabra3) {
    if (!palabra1 || !palabra2 || !palabra3) {
        console.log(`Debe ingresar las tres palabras.`);
    } else {
        console.log(`Frase: ${palabra1} ${palabra2} ${palabra3}`);
    }
}

// 6. Calcular el cubo de 3 números
// Bosquejo:
// Entrada: num1, num2, num3 (se leen) = 2, 3, 4
// Proceso: leer los 3 num; calcular el cubo de cada número
// Salida: mostrar el cubo de cada número

function cubo(num1, num2, num3) {
    let nums = [num1, num2, num3];
    for (let i = 0; i < nums.length; i++) {
        console.log(`El cubo de ${nums[i]} es ${nums[i] ** 3}`); // ** = operador de exponenciación ; nums[i] = toma los elementos del arreglo
    }
}

// 7. Mostrar tabla de multiplicar de un número
// Bosquejo:
// Entrada: num (se lee) = 3
// Proceso: leer num; calcular la tabla de multiplicar del número del 1 al 10
// Salida: mostrar la tabla de multiplicar

function tablamultiplicar(num) {
    let calculo = "";
    for (let i = 1; i <= 10; i++) {
        calculo += `${num} * ${i} = ${num * i} <br>`; //i = contador que va de 1 a 10 ; num * i = multiplicación del número por el contador
    }
    console.log(calculo);
}

// 8. Calcular factorial de un número
// Bosquejo:
// Entrada: número (se lee) = 5
// Proceso: leer num ; calcular el factorial del número
// Salida: mostrar el factorial

function factorial(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact = fact * i; // fact * i = multiplicación del factorial por el contador
    }
    console.log(`Resultado: ${fact}`);
}

// 9. Leer 4 números y mostrar los que sean pares
// Bosquejo:
// Entrada: num1, num2, num3, num4 (se leen) = 4, 8, 15, 23
// Proceso: leer los 4 num; verificar cuáles de los 4 números son pares
// Salida: mostrar los números pares

function mostrarpares(num1, num2, num3, num4) {
    let nums = [num1, num2, num3, num4];
    let resultado = "Números pares: ";

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] % 2 === 0) // % = operador mod ; === = operador igual a 
            resultado += nums[i] + " "; // nums[i] = toma los elementos del arreglo ; += = operador de concatenación ; " " = espacio entre números
    }
    console.log(resultado);
}

// 10. Sumar 2 grupos de 3 números
// Bosquejo:
// Entrada: a1, a2, a3, b1, b2, b3 (se leen) = Grupo A: 1, 2, 3 ; Grupo B: 4, 5, 6
// Proceso: leer a1, a2, a3, b1, b2, b3;  sumar los números de cada grupo
// Salida: mostrar la suma de cada grupo

function sumargrupos(a1, a2, a3, b1, b2, b3) {
    let grupoA = [a1, a2, a3];
    let grupoB = [b1, b2, b3];
    let sumaA = 0;
    let sumaB = 0;

    for (let i = 0; i < grupoA.length; i++) {
        sumaA = sumaA + grupoA[i];
    }
    for (let i = 0; i < grupoB.length; i++) {
        sumaB = sumaB + grupoB[i];
    }

    console.log("Suma grupo A: " + sumaA);
    console.log("Suma grupo B: " + sumaB);
}