const textoPedido =
  "  Café Latte, Té Verde, Muffin de Arándanos, Café Latte  ";

const preciosCrudos = [
  "2500 colones",
  "1800.50 colones",
  "3200 colones"
];

function generarRecibo() {

  // 1. trim() y split()
  const pedidoLimpio = textoPedido.trim();

  const productos = pedidoLimpio
    .split(",")
    .map(producto => producto.trim());


  // 2. includes()
  const tieneMuffin =
    productos.includes("Muffin de Arándanos");


  // 3. some()
  const tieneNombreLargo = productos.some(
    producto => producto.length > 15
  );


  // 4. find()
  const primerCafe = productos.find(
    producto => producto.includes("Café")
  );


  // 5. slice()
  const pedidoResumen = productos.slice(0, 2);


  // 6. parseInt() y parseFloat()
  const precioCafe = parseInt(preciosCrudos[0]);
  const precioTe = parseFloat(preciosCrudos[1]);
  const precioMuffin = parseInt(preciosCrudos[2]);


  // Hay dos Café Latte en el pedido
  const total =
    (precioCafe * 2) +
    precioTe +
    precioMuffin;


  // 7. replace()
  const etiquetaMoneda =
    preciosCrudos[0].replace("colones", "CRC");


  // 8. repeat()
  const separador = "-".repeat(35);


  // 9. toString()
  const totalTexto = total.toString();


  // 10. Recibo final
  console.log(separador);
  console.log("CAFETERÍA KODEX");
  console.log(separador);

  console.log("Productos:");

  productos.forEach(producto => {
    console.log("- " + producto);
  });

  console.log(separador);
  console.log("Total: " + totalTexto + " CRC");
  console.log(separador);


  // Comprobación de métodos
  console.log("¿Tiene muffin?:", tieneMuffin);
  console.log(
    "¿Tiene nombre largo?:",
    tieneNombreLargo
  );

  console.log("Primer café:", primerCafe);

  console.log(
    "Primeros dos productos:",
    pedidoResumen
  );

  console.log(
    "Etiqueta moneda:",
    etiquetaMoneda
  );
}


generarRecibo();