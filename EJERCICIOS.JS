//Ejercicio 1. Sistema de inventario inteligente
function Producto(codigo, nombre, categoria, precio, cantidad) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = precio;
    this.cantidad = cantidad;
}

let inventario = [];

function registrarProducto(producto) {
    inventario.push(producto);
}

registrarProducto(new Producto(1, "Mouse", "Hardware", 10, 3));
registrarProducto(new Producto(2, "Teclado", "Hardware", 20, 4));
registrarProducto(new Producto(3, "Monitor", "Hardware", 30, 5));

console.log("Inventario");

for (let i = 0; i < inventario.length; i++) {
    console.log(inventario[i]);
}

const totalInventario = () => {
    let total = 0;

    for (let i = 0; i < inventario.length; i++) {
        total += inventario[i].precio * inventario[i].cantidad;
    }

    return total;
};

console.log("Total del inventario: $" + totalInventario());

let pocosProductos = inventario.filter(function(producto) {
    return producto.cantidad < 5;
});

console.log("Productos con cantidad menor a 5:");
console.log(pocosProductos);


//Ejercicio 2. Gestión de estudiantes
let estudiantes = [
    {
        nombre: "Gaby",
        notas: [8, 9, 10],
        asistencia: 95
    },
    {
        nombre: "Edu",
        notas: [6, 7, 8],
        asistencia: 80
    },
    {
        nombre: "Danna",
        notas: [4, 5, 6],
        asistencia: 70
    }
];

const calcularPromedio = (notas) => {
    let sumaNotas = 0;

    for (let i = 0; i < notas.length; i++) {
        sumaNotas += notas[i];
    }

    return sumaNotas / notas.length;
};

let promedios = estudiantes.map(function(estudiante) {
    return {
        nombre: estudiante.nombre,
        promedio: calcularPromedio(estudiante.notas)
    };
});

console.log("Promedios");
console.log(promedios);

let aprobados = promedios.filter(function(estudiante) {
    return estudiante.promedio >= 7;
});

console.log("Aprobados");
console.log(aprobados);

console.log("Rendimiento");

for (let i = 0; i < promedios.length; i++) {

    if (promedios[i].promedio >= 9) {
        console.log(promedios[i].nombre + ": Muy bien");
    } else if (promedios[i].promedio >= 7) {
        console.log(promedios[i].nombre + ": Bien");
    } else {
        console.log(promedios[i].nombre + ": Debe mejorar");
    }

}

console.log("Notas con FOR");

for (let i = 0; i < estudiantes.length; i++) {

    console.log(estudiantes[i].nombre);

    for (let j = 0; j < estudiantes[i].notas.length; j++) {
        console.log(estudiantes[i].notas[j]);
    }

}

console.log( "Notas con WHILE");

let contador = 0;

while (contador < estudiantes[0].notas.length) {
    console.log(estudiantes[0].notas[contador]);
    contador++;
}

//Ejercicio 3. Registro de vehículos
function Vehiculo(placa, marca, anio, kilometraje) {
    this.placa = placa;
    this.marca = marca;
    this.anio = anio;
    this.kilometraje = kilometraje;
}

let vehiculos = [];

vehiculos.push(new Vehiculo("PLR-123", "Hyundai", 2015, 80000));
vehiculos.push(new Vehiculo("JJE-456", "Ford", 2020, 25000));
vehiculos.push(new Vehiculo("GMX-789", "Kia", 2024, 120000));

console.log("Vehículos");

for (let i = 0; i < vehiculos.length; i++) {
    console.log(vehiculos[i]);
}

let mayorVehiculo = vehiculos[0];

for (let i = 1; i < vehiculos.length; i++) {

    if (vehiculos[i].kilometraje > mayorVehiculo.kilometraje) {
        mayorVehiculo = vehiculos[i];
    }

}

console.log("Vehículo con mayor kilometraje:");
console.log(mayorVehiculo);

console.log("Antigüedad");

for (let i = 0; i < vehiculos.length; i++) {

    if (vehiculos[i].anio >= 2022) {
        console.log(vehiculos[i].marca + ": Nuevo");
    } else if (vehiculos[i].anio >= 2018) {
        console.log(vehiculos[i].marca + ": Semi nuevo");
    } else {
        console.log(vehiculos[i].marca + ": Antiguo");
    }

}

//Ejercicio 4. Biblioteca digital
let libros = [
    {
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        anio: 1967,
        disponible: true
    },
    {
        titulo: "Don Quijote",
        autor: "Miguel de Cervantes",
        anio: 1605,
        disponible: false
    },
    {
        titulo: "El Principito",
        autor: "Antoine de Saint-Exupéry",
        anio: 1943,
        disponible: true
    }
];

let autorBuscado = "Gabriel García Márquez";

console.log("Libros del autor");

for (let i = 0; i < libros.length; i++) {

    if (libros[i].autor == autorBuscado) {
        console.log(libros[i]);
    }

}

let librosDisponibles = libros.filter(function(libro) {
    return libro.disponible == true;
});

console.log("Libros disponibles");
console.log(librosDisponibles);

console.log("Antigüedad");

for (let i = 0; i < libros.length; i++) {

    if (libros[i].anio >= 2015) {
        console.log(libros[i].titulo + ": Nuevo");
    } else if (libros[i].anio >= 2000) {
        console.log(libros[i].titulo + ": Moderno");
    } else {
        console.log(libros[i].titulo + ": Antiguo");
    }

}
//Ejercicio 5. Gestión de empleados
let empleados = [
    {
        nombre: "Juan",
        departamento: "Ventas",
        salario: 700,
        experiencia: 2
    },
    {
        nombre: "Ana",
        departamento: "Contabilidad",
        salario: 900,
        experiencia: 6
    },
    {
        nombre: "Luis",
        departamento: "Sistemas",
        salario: 1200,
        experiencia: 10
    }
];

let sumaSalarios = 0;

for (let i = 0; i < empleados.length; i++) {
    sumaSalarios += empleados[i].salario;
}

let promedioSalario = sumaSalarios / empleados.length;

console.log("Salario promedio: $" + promedioSalario);

let mayorSalario = empleados[0];

for (let i = 1; i < empleados.length; i++) {

    if (empleados[i].salario > mayorSalario.salario) {
        mayorSalario = empleados[i];
    }

}

console.log("Empleado con mayor salario:");
console.log(mayorSalario);

console.log("Experiencia");

for (let i = 0; i < empleados.length; i++) {

    if (empleados[i].experiencia >= 10) {
        console.log(empleados[i].nombre + ": Experto");
    } else if (empleados[i].experiencia >= 5) {
        console.log(empleados[i].nombre + ": Intermedio");
    } else {
        console.log(empleados[i].nombre + ": Principiante");
    }

}

//Ejercicio 6. Sistema bancario
function Cuenta(titular, saldo, tipoCuenta) {
    this.titular = titular;
    this.saldo = saldo;
    this.tipoCuenta = tipoCuenta;
}

let cuenta1 = new Cuenta("María", 500, "Ahorros");

function depositar(cuenta, dinero) {
    cuenta.saldo = cuenta.saldo + dinero;
}

function retirar(cuenta, dinero) {

    if (dinero <= cuenta.saldo) {
        cuenta.saldo = cuenta.saldo - dinero;
    } else {
        console.log("Saldo insuficiente");
    }

}

function consultar(cuenta) {
    console.log("Titular: " + cuenta.titular);
    console.log("Saldo: $" + cuenta.saldo);
    console.log("Tipo de cuenta: " + cuenta.tipoCuenta);
}

consultar(cuenta1);
depositar(cuenta1, 200);
consultar(cuenta1);
retirar(cuenta1, 100);
consultar(cuenta1);
//Ejercicio 7. Sistema meteorológico
let ciudades = [
    {
        nombre: "Guayaquil",
        temperatura: 32
    },
    {
        nombre: "Quito",
        temperatura: 18
    },
    {
        nombre: "Cuenca",
        temperatura: 22
    }
];

let maxima = ciudades[0].temperatura;

for (let i = 1; i < ciudades.length; i++) {

    if (ciudades[i].temperatura > maxima) {
        maxima = ciudades[i].temperatura;
    }

}

console.log("Temperatura máxima: " + maxima);
let minima = ciudades[0].temperatura;

for (let i = 1; i < ciudades.length; i++) {

    if (ciudades[i].temperatura < minima) {
        minima = ciudades[i].temperatura;
    }

}

console.log("Temperatura mínima: " + minima);
let sumaTemperaturas = 0;

for (let i = 0; i < ciudades.length; i++) {
    sumaTemperaturas += ciudades[i].temperatura;
}

let promedioTemperatura = sumaTemperaturas / ciudades.length;

console.log("Promedio: " + promedioTemperatura);

let clima = "";

if (promedioTemperatura >= 30) {
    clima = "Caluroso";
} else if (promedioTemperatura >= 20) {
    clima = "Templado";
} else {
    clima = "Frío";
}

console.log("Clima: " + clima);

switch (clima) {

    case "Caluroso":
        console.log("Usa ropa ligera.");
        break;

    case "Templado":
        console.log("El clima es agradable.");
        break;

    case "Frío":
        console.log("Usa un abrigo.");
        break;

}
//Ejercicio 8. Sistema de reservas de hotel
let habitaciones = [
    {
        numero: 101,
        tipo: "Simple",
        precio: 40,
        disponible: true
    },
    {
        numero: 102,
        tipo: "Doble",
        precio: 70,
        disponible: false
    },
    {
        numero: 103,
        tipo: "Suite",
        precio: 120,
        disponible: true
    }
];

console.log("Habitaciones");

for (let i = 0; i < habitaciones.length; i++) {
    console.log(habitaciones[i]);
}

let habitacionesDisponibles = habitaciones.filter(function(habitacion) {
    return habitacion.disponible == true;
});

console.log("Habitaciones disponibles");
console.log(habitacionesDisponibles);