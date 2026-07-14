/* 1. Escribe un programa que solicite al usuario ingresar dos números y determine cuál de los dos números es mayor. Imprime por consola lo siguiente:
    -Si el primer número es mayor: El número 'NUMERO 1' es mayor.
    -Si el segundo número es mayor: El número 'NUMERO 2' es mayor.
    -Si ambos números son iguales: Los números son iguales.*/
// Escribe debajo tu código
let numero1 = prompt('Ingrese primer número.');
let numero2 = prompt('Ingrese segundo número.');

if (numero1 > numero2) {
  console.log(`El número ${numero1} es mayor.`);
} else if (numero2 > numero1) {
  console.log(`El número ${numero2} es mayor.`);
} else {
  console.log('Los números son iguales.');
}

/* 2. Asigna a una variable llamada "number" un número. Escribe un programa que determine si ese número es positivo, negativo o igual a cero. Imprime por consola lo siguiente:
    -'NUMERO' es un número positivo.
    -'NUMERO' es un número negativo.
    -'NUMERO' es igual a cero.*/
// Escribe debajo tu código
let number = 20;

if (number > 0) {
  console.log(`${number} es un número positivo.`);
} else if (number < 0) {
  console.log(`${number} es un número negativo.`);
} else {
  console.log(`${number} es igual a cero`);
}

/* 3. Crea un objeto llamado "persona" que represente a una persona con propiedades como nombre, edad, profesión y un método llamado saludar que imprima un saludo con el nombre de la persona. Por ejemplo: Hola, mi nombre es 'NOMBRE' y tengo 'EDAD' años. */
// Escribe debajo tu código
const persona = {
  nombre: 'Sara',
  edad: 23,
  profesión: 'Cantante',
  saludar() {
    console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
  },
};

/* 4. Crea un objeto llamado 'coche' con propiedades 'marca', 'modelo' y 'velocidad', y un método llamado 'acelerar' que incremente la velocidad del coche en 10 km/h. */
// Escribe debajo tu código

const coche = {
  marca: 'Seat',
  modelo: 'Ibiza',
  velocidad: 100,
  acelerar() {
    return this.velocidad + 10;
  },
};

/* 5. Crea un objeto llamado 'fruta' con propiedades como 'nombre', 'color' y 'precio'. Luego, crea un método llamado 'descuento' que aplique un descuento del 10% al precio y muestre el precio con descuento. */
// Escribe debajo tu código
const fruta = {
  nombre: 'Manzana',
  color: 'Roja',
  precio: 1.95,
  descuento() {
    return this.precio * 0.9;
  },
};

console.log(fruta.descuento());

/* 6. Escribe un programa que determine si una persona puede obtener una licencia de conducir. Declara dos variables: una llamada edad y otra llamada tieneMultas. A esta última asígnale un valor booleano. Debe cumplir con dos condiciones: ser mayor de 18 años y no tener multas pendientes. Muestra en consola un mensaje distinto para cada caso. */
// Escribe debajo tu código
let edad = 20;
let tieneMultas = true;

if (edad > 18 && tieneMultas === false) {
  console.log('Puede obtener una licencia de conducir.');
} else {
  console.log('No puede obtener una licencia de conducir.');
}
