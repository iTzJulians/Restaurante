let prompt = require(`prompt-sync`)();


let menu = [
    plato1 = { nombre: "hamburguesa", precio: 13000, categoria: "fuerte", disponible: true },
    plato3 = { nombre: "limonada", precio: 6000, categoria: "bebida", disponible: true },
    plato4 = { nombre: "ensalada", precio: 4000, categoria: "entrada", disponible: false },
    plato5 = { nombre: "helado", precio: 8500, categoria: "postre", disponible: true },
    plato2 = { nombre: "gaseosa", precio: 8500, categoria: "bebida", disponible: true },
];

function MostrarMenu(menuNuevo) {
    console.log("=========MENU==========")
    for (let i = 0; i < menuNuevo.length; i++) {

        console.log(`(${i + 1}) ${menuNuevo[i].nombre}`);
        console.log(`Precio: ${menuNuevo[i].precio} COP`);
    }
    console.log("=======================")

}
function SoloDisponibles(platos) {
    let platosDisponibles = [];
    for (let i = 0; i < platos.length; i++) {
        if (platos[i].disponible) {
            platosDisponibles.push(platos[i]);
        }
    }
    return platosDisponibles;
}
function CalcularCuenta(pedidoCuenta) {
    let subtotal = 0;
    for (let i = 0; i < pedidoCuenta.length; i++) {
        subtotal += pedidoCuenta[i].precio;
        console.log(`Plato ${pedidoCuenta[i].nombre}`);

    }
    let iva = 0.19;
    subtotal += subtotal * iva;
    console.log("El total a pagar es de: ", subtotal);

}
function PlatosPorCatergoria(platos, categoria) {
    let platosCategoria = [];
    for (let i = 0; i < platos.length; i++) {
        if (platos[i].categoria == categoria) {
            platosCategoria.push(platos[i]);
        }
    }
    return platosCategoria;
}
//RETO 1
console.log("----------RETO 1-----------");

MostrarMenu(menu);

//RETO 2
console.log("----------RETO 2-----------");
let platosDisponibles = SoloDisponibles(menu);
MostrarMenu(platosDisponibles);

//RETO 3
console.log("----------RETO 3-----------");
let pedido = [];
console.log("Agregando platos...");

pedido.push(platosDisponibles[0], platosDisponibles[2], platosDisponibles[1]);
let platoQuitado = pedido.pop();
console.log(`Quitando plato ${platoQuitado.nombre}`);
let nombresPlatos = [];
for (let i = 0; i < pedido.length; i++) {
    nombresPlatos.push(pedido[i].nombre);
}
console.log(`Pedido: ${nombresPlatos.join(", ")}`);

//RETO 4
console.log("----------RETO 4-----------");
CalcularCuenta(pedido);

//RETO 5
let pedidoRealizado = false;
while (!pedidoRealizado) {
    console.log("----------RETO 5-----------");
    
    MostrarMenu(platosDisponibles);
    let opcionPedido = prompt("ELige una opcion del menu ");
    opcionPedido = Number(opcionPedido);
    if (isNaN(opcionPedido)) {
        console.log("Opcion invalida");
        continue;
    }
    if (opcionPedido < 1 || opcionPedido > platosDisponibles.length) {
        console.log("Opcion invalida");
    }
    else {
        pedido.push(platosDisponibles[opcionPedido - 1]);
        CalcularCuenta(pedido);
        pedidoRealizado = true;
    }
}
//BONUS
console.log("----------BONUS-----------");
let platosCategoria = PlatosPorCatergoria(menu, "bebida");
for (let i = 0; i < platosCategoria.length; i++) {
    
    console.log(`Platos de la misma categoria: ${platosCategoria[i].nombre}`);
}
