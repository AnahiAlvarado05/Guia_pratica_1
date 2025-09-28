// 1. Promedio de un arreglo 
// Procesa solo en grupos de 5
function promedioss(promedio) {
    for (let i = 0; i <= promedio.length - 5; i += 5) { // promedio,length - 5 = 5 elementos ; i += 5 = avanza de 5 en 5
        promedios(promedio[i], promedio[i+1], promedio[i+2], promedio[i+3], promedio[i+4]);
    }
}
// let arreglo =  [5, 7, 9, 3, 6];



// 2. Contar impares en un arreglo 
// Procesa solo en grupos de 5

function contarimparess(impares) {
    for (let i = 0; i <= impares.length - 5; i += 5) { // promedio,length - 5 = 5 elementos ; i += 5 = avanza de 5 en 5
        contarimpares([impares[i], impares[i+1], impares[i+2], impares[i+3], impares[i+4]]);
    }
}
// let arreglo = [2, 5, 7, 8, 10];



// 3. Mayores de edad en un arreglo 
// Procesa solo en grupos de 5

function mayoresedadd(edades) {
    for (let i = 0; i <= edades.length - 5; i += 5) { // promedio,length - 5 = 5 elementos ; i += 5 = avanza de 5 en 5
        mayoresedad([edades[i], edades[i+1], edades[i+2], edades[i+3], edades[i+4]]);
    }
}
// let arreglo = [15, 22, 18, 30, 12];



// 4. Buscar valor en un arreglo
// Procesa solo en grupos de 4

function buscarvalores(arreglo, valor) {
    for (let i = 0; i <= arreglo.length - 4; i += 4) { // promedio,length - 4 = 4 elementos ; i += 4 = avanza de 4 en 4
        buscarvalor([arreglo[i], arreglo[i+1], arreglo[i+2], arreglo[i+3]], valor);
    }
}
// let arreglo = [4, 8, 15, 23], 15];



// 5. Concatenar palabras de un arreglo 
// Procesa solo en grupos de 3

function concatenarpalabrass(concatenar) {
    for (let i = 0; i <= concatenar.length - 3; i += 3) { // promedio,length - 3 = 3 elementos ; i += 3 = avanza de 3 en 3
        concatenarpalabras(concatenar[i], concatenar[i+1], concatenar[i+2]);
    }
}
// let arreglo = ["Me", "gusta", "programar"];



// 6. Cubo de elementos en arreglo 
// Procesa solo en grupos de 3

function cubos(cubo) {
    for (let i = 0; i <= cubo.length - 3; i += 3) { // promedio,length - 3 = 3 elementos ; i += 3 = avanza de 3 en 3
        cubo([cubo[i], cubo[i+1], cubo[i+2]]);
    }
}
// let arreflo = [2, 3, 4];



// 7. Tabla de multiplicar de elementos 
// Procesa solo de uno en uno

function tablamultiplicarr(tabla) {
    for (let i = 0; i < tabla.length; i++) {   // i < tabla.length = recorre todo el arreglo
        tablamultiplicar(tabla[i]);
    }
}
// let arreglo = [3, 5, 7];



// 8. Factorial de elementos en arreglo 
// Procesa solo de uno en uno

function factoriales(elementos) {
    for (let i = 0; i < elementos.length; i++) { // i < elementos.length = recorre todo el arreglo
        factorial(elementos[i]);
    }
}
// let arreglo = [4, 5, 6];



// 9. Copiar pares a otro arreglo 
// Procesa solo en grupos de 4

function copiarparess(pares) {
    for (let i = 0; i <= pares.length - 4; i += 4) { // promedio,length - 4 = 4 elementos ; i += 4 = avanza de 4 en 4
        mostrarpares([pares[i], pares[i+1], pares[i+2], pares[i+3]]);
    }
}
// let arreglo = [15, 22, 18, 30, 12];



// 10. Suma de dos arreglos 
// Procesa solo en grupos de 3

function sumadosarreglos(conjuntoA, conjuntoB) {
    let longitud = Math.min(arregloA.length, arregloB.length); // math.min = toma la longitud del arreglo mas corto
    for (let i = 0; i <= longitud - 3; i += 3) {
        let grupoA = [conjuntoA[i], conjuntoA[i+1], conjuntoA[i+2]]; // conjuntoA[i] = toma los elementos del arreglo A ; conjuntoA[i+1] = toma los elementos del arreglo A + 1 ; conjuntoA[i+2] = toma los elementos del arreglo A + 2
        let grupoB = [conjuntoB[i], conjuntoB[i+1], conjuntoB[i+2]]; // conjuntoB[i] = toma los elementos del arreglo B ; conjuntoB[i+1] = toma los elementos del arreglo B + 1 ; conjuntoB[i+2] = toma los elementos del arreglo B + 2
        sumargrupos(grupoA, grupoB);
    }
}
// let arregloA = [1, 2, 3, 4, 5, 6];
// let arregloB = [10, 20, 30, 40, 50, 60];
