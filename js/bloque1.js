// 1. Contar caracteres de una palabra 
// Bosquejo
// Entrada: palabras (se lee) = "Manzana"
// Proceso: contar la cantidad de caracteres de la palabra
// Salida: mostrar la cantidad de caracteres

function contarcaracter(palabras){
    if (palabras && palabras.length){ 
        console.log (`La palabra ${palabras} tiene ${palabras.length} letras <br><br>`);
    } else {
        console.log (`No ingresó ningún texto`);
        return
    }
}
// contarcaracter("Manzana");


// 2. Contar apariciones de una letra especifica
// Bosquejo
// Entrada: texto (se lee) = "Me encanta el café"
// Proceso: contar cuántas veces aparece la letra 'a' en el texto
// Salida: mostrar cuántas veces aparece la letra 'a'

function apariciones(texto, letra){
    let contador = 0;

    if (!texto){  // la expresión ! invierte su valor lógico
        console.log (`No ingresó ningún texto`);
        return
    } else {
        for ( let i = 0; i < texto.length; i++){
            if (texto[i].toLowerCase() === letra){ // toLowerCase() - para convertir todas las letras de una cadena en minúsculas 
                contador++;
            }
    }
    console.log (`En el texto: ${texto}<br>`);
    console.log (`La letra "${letra}" aparece ${contador} veces`);
    }
}
// apariciones("Me encanta el café");


// 3. Invertir un texto
// Bosquejo
// Entrada: texto (se lee) = "Quito"
// Proceso: invertir el texto
// Salida: mostrar el texto invertido

function invertir(texto){
let textoinvertido = "";        
    for (let i = texto.length - 1; i >= 0; i--) {
        textoinvertido += texto[i]; 
    }
    console.log (`Texto invertido: ${textoinvertido}`);
}
// invertir("Quito");


// 4. Comparar longitud de cadenas
// Bosquejo
// Entrada: apellido1 y apellido2 (se leen) = "García", "Pérez"
// Proceso: comparar la longitud de los textos
// Salida: mostrar cuál texto tiene más caracteres o si son iguales

function compararlongitud(apellido1, apellido2){

    // la expresión ! invierte su valor lógico
    if (!apellido1 || !apellido2){ // se utiliza || u OR para evaluar si al menos una condición es verdadera 
        console.log (`Ingresar ambos textos`);
        return
    } else if (apellido1.length > apellido2.length){
        console.log (`El apellido ${texto1} tiene más letras.`);
    } else if (apellido1.length < apellido2.length){
        console.log (`El apellido ${texto2} tiene más letras.`);
    } else {
        console.log (`Ambos apellidos tiene el mismo número de letras`);
    }
}
// compararlongitud("García", "Pérez");


// 5. Iniciales de un nombre completo
// Bosquejo
// Entrada: nombre completo (se lee) = "Ana María Torres"
// Proceso: obtener las iniciales del nombre completo
// Salida: mostrar las iniciales del nombre completo

function iniciales(datos){

    if (datos){
        let palabras = datos.split(" "); // .split - separa en palabras
        let iniciales = ""; 

        for (let i = 0; i < palabras.length; i++){
            iniciales += palabras [i][0] + ".";
        }
        console.log ("Datos: " + datos);
        console.log ("Sus iniciales son: " + iniciales);
    } else {
        console.log ("Ingrese los datos correspondientes")
    }
}
// iniciales("Ana María Torres"); // sus iniciales son: A.M.T


// 6. Reemplazo de caracteres
// Bosquejo
// Entrada: texto (se lee) = "Programador", carácter (se lee) = "a", cambio (se lee) = "i"
// Proceso: reemplazar todas las apariciones del carácter a buscar por el carácter de reemplazo
// Salida: mostrar el texto modificado

function reemplazocaracteres(texto, caracter, cambio){

    if (!texto || !caracter || !cambio){ // la expresión ! invierte su valor lógico
        console.log (`Ingrese todos los datos requeridos`);
        return

    } else {
        console.log (`Texto Principal: ${texto}`);
        console.log (`Se modificara todas las "${caracter}" por "${cambio}"`);
        console.log (`Nuevo texto: ${texto.replace(new RegExp(caracter,"g"),cambio)}`);
    }
    // .replace() - busca una parte del texto y la reemplaza por otra
    // new RegExp() - es util cuando no conoces el patrón de antemano
    // caracter - variable que contiene el carácter a reemplazar
    // "g" - significa global - reemplaza todas las apariciones, no solo la primera
}
// reemplazocaracteres("Programador", "a", "i");


// 7. Palabra palíndroma
//Palíndromo: Palabras, números o frases que se leen de la misma manera en ambos sentidos 
// Bosquejo
// Entrada: palabra (se lee) = "radar"
// Proceso: verificar si la palabra es palíndroma
// Salida: mostrar si la palabra es palíndroma o no

function palindroma(palabra){
    let invertida = "";

   for (let c = palabra.length - 1; c >= 0; c--){
    invertida = invertida + palabra [c];
   }
   if (palabra === invertida){
        console.log ("La palabra es Palindroma");
   } else {
    console.log ("No es una palabra Palindroma");
   }

}
// palindroma("radar"); // La palabra es palindroma
// palindroma("casa"); // No es una palabra palindroma 


// 8. Frases con mayor cantidad de caracteres
// Bosquejo:¿
// Entrada: dos textos (se leen) = "Me gusta el fútbol", "Prefiero el baloncesto"
// Proceso: comparar la cantidad de caracteres de ambos textos
// Salida: mostrar cuál texto tiene más caracteres o si son iguales

function cantidadcarac(texto1, texto2){

    // la expresión ! invierte su valor lógico
    if (!texto1 || !texto2){ // se utiliza || u OR para evaluar si al menos una condición es verdadera 
        console.log (`Ingresar ambos textos`);
        return

    } else if (texto1.length > texto2.length){
        console.log (`La frase "${texto1}" tiene más caracteres.`);
    } else if (texto1.length < texto2.length){
        console.log (`La frase "${texto2}" tiene más caracteres.`);
    } else {
        console.log (`Ambas frases contienen el mismo número de caracteres`);
    }
}
// cantidadcarac("Me gusta el fútbol", "Prefiero el baloncesto");


// 9. Contar apariciones de un cáracter elegido 
// Bosquejo
// Entrada: texto (se lee) = "Examen de programación", carácter (se lee) = "m"
// Proceso: contar cuántas veces aparece el carácter en el texto
// Salida: mostrar cuántas veces aparece el carácter

function contaraparicion(texto, caracter){
    let contador = 0

    if (!texto || !caracter){ // la expresión ! invierte su valor lógico
        console.log (`Ingrese todos los datos requeridos`);
        return

    } else {
        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === caracter) { // texto[i] - accede a cada letra del texto
                contador++;
            }
        }
        console.log (`Texto Principal: ${texto})`); 
        console.log (`Carácter a contar: ${caracter}`);
        console.log (`La letra ${caracter} aparece ${contador} veces`);
    }
}
// contaraparicion("Examen de programación", "m");


// 10. Dividir oración en palabras
// Bosquejo
// Entrada: oración (se lee) = "Me gusta aprender programación"
// Proceso: dividir la oración en palabras
// Salida: mostrar las palabras por separado

function dividiroraciones(oracion){

    if (!oracion){
        console.log("Ingrese una oración");
        return;
    } else {
        let palabras = oracion.split(" ");

        console.log("Oración: " + oracion);
        console.log("Palabras separadas:");

        for (let i = 0; i < palabras.length; i++) {
            console.log(palabras[i]);
        }
    }
}
// dividiroraciones("Me gusta aprender programación"); 
// Palabra separadas: 
// Me
// gusta
// aprender
// programación