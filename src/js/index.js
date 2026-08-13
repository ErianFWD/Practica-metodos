function validarInventario(productos) {
  const tieneAgotado = productos.includes("agotado");

  const tieneNombreLargo = productos.some(producto => producto.length > 15);

  return tieneAgotado || tieneNombreLargo;
}

// Pruebas
console.log(validarInventario(["café", "leche", "agotado"]));
// true

console.log(validarInventario(["pan", "producto-muy-largo"]));
// true

console.log(validarInventario(["pan", "leche", "café"]));
// false

//Parte 2

//codigo corregido

const usuarios = [
  { nombre: "Ana", edad: 17 },
  { nombre: "Carlos", edad: 22 },
  { nombre: "María", edad: 16 },
  { nombre: "Luis", edad: 30 }
];

const mayorEdad = usuarios.find(usuario => usuario.edad >= 18);

const primerosTres = usuarios.slice(0, 3);

console.log(mayorEdad);
console.log(primerosTres);

//Parte 3

const texto = " Hola, MUNDO!! ";

const resultado = texto
  .trim()
  .toLowerCase()
  .replace(",", "")
  .replace(/!/g, "");

console.log(resultado);

const texto = " Hola, MUNDO!! ";

const resultado = texto
  .trim()
  .toLowerCase()
  .replace(/[,!]/g, "");

console.log(resultado);

//Parte 4

console.log(parseInt("42"));
console.log(parseInt("15 unidades"));
console.log(parseInt("3.99"));
console.log(parseFloat("3.50 kg"));
console.log(parseFloat("  8.75  "));
console.log(parseInt("abc123"));
console.log(parseFloat("12.5abc"));
console.log(parseInt("FF", 16));
console.log(parseFloat("texto"));
console.log(parseInt("0010"));

//Parte 5

//Codigo refactorizado

function crearFactura(listaProductos) {
  const productos = listaProductos.split(",");
  const separador = "-".repeat(40);

  let factura = "FACTURA\n";
  factura += separador + "\n";

  productos.forEach((producto, indice) => {
    factura += `${indice + 1}. ${producto.trim()}\n`;
  });

  factura += separador;

  return factura;
}

console.log(crearFactura("Café,Pan,Leche"));

//Parte 6

function contarPalabras(frase) {
  const fraseLimpia = frase.trim();

  return fraseLimpia.split(/\s+/).length;
}

console.log(contarPalabras(" el sol brilla hoy "));

//Parte 7

const notas = [3, 5, 4, 8, 6];

const primerAprobado = notas.find(nota => nota >= 6);

console.log(primerAprobado);

//Parte 8

function esSegura(clave) {
  const tieneNumeral = clave.includes("#");

  const tieneNumero = clave
    .split("")
    .some(caracter => /\d/.test(caracter));

  return tieneNumeral && tieneNumero;
}

console.log(esSegura("casa#4"));
console.log(esSegura("casa"));

//Parte 9

const fecha = "2025-07-24";

const año = fecha.slice(0, 4);

const fechaConBarras = fecha.replace(/-/g, "/");

const fechaFormateada =
  fechaConBarras.slice(8, 10) + "/" +
  fechaConBarras.slice(5, 7) + "/" +
  fechaConBarras.slice(0, 4);

console.log(año);
console.log(fechaFormateada);

//Parte 10

const textoUnidades = "15 unidades";
const textoPeso = "3.50 kg";

// Uso parseInt porque quiero obtener un número entero.
// Uso parseFloat porque el segundo valor contiene decimales.

const unidades = parseInt(textoUnidades);
const peso = parseFloat(textoPeso);

const suma = unidades + peso;

const resultadoFinal = suma.toString();

console.log(unidades);
console.log(peso);
console.log(suma);
console.log(resultadoFinal);