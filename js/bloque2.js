// 1. Contar caracteres de varias palabras
function contarCaracteresArreglo(caracter) {
    for (let i = 0; i < caracter.length; i++) { // i < caracter.length = recorre todo el arreglo
        contarcaracter(caracter[i]);
    } 
}
// contarCaracteresArreglo(["Manzana", "Pera", "Sandía"]);


// 2. Contar apariciones de la letra 'a' en varias frases
function contarAparicionesArreglo(apariciones) {
    for (let i = 0; i < apariciones.length; i++) { // i < apariciones.length = recorre todo el arreglo
        apariciones(apariciones[i]);
    }
}
// contarAparicionesArreglo(["Me encanta el café", "Estudio programación"]);


// 3. Invertir varios textos
function invertirArreglo(invertir) {
    for (let i = 0; i < invertir.length; i++) { // i < invertir.length = recorre todo el arreglo
        invertir(invertir[i]);
    }
}
// invertirArreglo(["Quito", "Lima"]);


// 4. Comparar longitudes de pares de palabras en un arreglo
function compararLongitudArreglo(longitud) {
    for (let i = 0; i < longitud.length - 1; i += 2) { // i < longitud.length - 1 = recorre todo el arreglo menos el último ; i += 2 = avanza de 2 en 2
        compararlongitud(longitud[i], longitud[i + 1]); // longitud[i] = toma los elementos del arreglo ; longitud[i + 1] = toma los elementos del arreglo + 1
    }
}
// compararLongitudArreglo(["García", "Pérez", "López", "Ramírez"]);


// 5. Iniciales de varios nombres completos
function inicialesArreglo(iniciales) {
    for (let i = 0; i < iniciales.length; i++) { // i < iniciales.length = recorre todo el arreglo
        iniciales(iniciales[i]);
    }
}
// inicialesArreglo(["Ana María Torres", "Juan Carlos Pérez"]);


// 6. Reemplazo de caracteres en varios textos
function reemplazoCaracteresArreglo(arreglo, caracter, cambio) {
    for (let i = 0; i < arreglo.length; i++) { // i < arreglo.length = recorre todo el arreglo
        reemplazocaracteres(arreglo[i], caracter, cambio); // arreglo[i] = toma los elementos del arreglo ; caracter = toma el carácter a buscar ; cambio = toma el carácter de reemplazo
    }
}
// reemplazoCaracteresArreglo(["Programador", "Motor"], "a", "i");


// 7. Palíndromos en un arreglo
function palindromosArreglo(palindromo) {
    for (let i = 0; i < palindromo.length; i++) { // i < palindromo.length = recorre todo el arreglo
        palindroma(palindromo[i]);
    }
}
// palindromosArreglo(["radar", "oso", "casa"]);


// 8. Frase con más caracteres en varios textos (muestra todas las comparaciones posibles)
function fraseMayorCaracteresArreglo(mayor) {
    for (let i = 0; i < mayor.length - 1; i++) { // i < mayor.length - 1 = recorre todo el arreglo menos el último
        cantidadcarac(mayor[i], mayor[i + 1]); // mayor[i] = toma los elementos del arreglo ; mayor[i + 1] = toma los elementos del arreglo + 1
    }
}
// fraseMayorCaracteresArreglo(["Me gusta el fútbol", "Prefiero el baloncesto", "Adiós"]);


// 9. Contar apariciones de un carácter en varios textos
function contarAparicionesCaracterArreglo(apariciones, caracter) {
    for (let i = 0; i < apariciones.length; i++) { // i < apariciones.length = recorre todo el arreglo
        contaraparicion(apariciones[i], caracter); // apariciones[i] = toma los elementos del arreglo ; caracter = toma el carácter a buscar
    }
}
// contarAparicionesCaracterArreglo(["Examen de programación", "Hola mundo"], "m");

// 10. Dividir varias oraciones en palabras
function dividirOracionesArreglo(oraciones) {
    for (let i = 0; i < oraciones.length; i++) { // i < oraciones.length = recorre todo el arreglo
        dividiroraciones(oraciones[i]);
    }
}
// dividirOracionesArreglo(["Me gusta aprender programación", "Hola mundo"]);