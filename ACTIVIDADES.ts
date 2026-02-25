/**
 * EJERCICIO 8: Sistema de Gestión de Actividades (Consolidado)
 * Incluye: Mueblería, Florería y Compañía de Seguros.
 */

// ==========================================
// 1. MUEBLERÍA: Actualización de Precios
// ==========================================

interface Mueble {
    id: number;
    nombre: string;
    precio: number;
}

const inventarioMuebles: Mueble[] = [];

function añadirMueble(id: number, nombre: string, precio: number): void {
    inventarioMuebles.push({ id, nombre, precio });
    console.log(`[MUEBLERÍA] Mueble añadido: ${nombre} (ID: ${id})`);
}

function mostrarInventarioMuebles(): void {
    console.log("\n--- INVENTARIO DE MUEBLES ---");
    inventarioMuebles.forEach(m => console.log(`ID: ${m.id} | ${m.nombre} | Precio: S/. ${m.precio}`));
    console.log("-----------------------------\n");
}

function actualizarPrecioMueble(id: number, nuevoPrecio: number): void {
    console.log(`[MUEBLERÍA] Actualizando precio para ID ${id} en 3 segundos...`);
    setTimeout(() => {
        const muebleEncontrado = inventarioMuebles.find(m => m.id === id);
        if (muebleEncontrado) {
            const anterior = muebleEncontrado.precio;
            muebleEncontrado.precio = nuevoPrecio;
            console.log(`\n[MUEBLERÍA-ACTUALIZACIÓN] "${muebleEncontrado.nombre}" cambió de S/. ${anterior} a S/. ${nuevoPrecio}`);
            mostrarInventarioMuebles();
        }
    }, 3000);
}

// ==========================================
// 2. FLORERÍA: Envío Programado
// ==========================================

interface PedidoFlor {
    id: number;
    cliente: string;
    cantidad: number;
    tipoFlores: string;
    estado: "pendiente" | "enviado";
}

const pedidosFlores: PedidoFlor[] = [];
let idPedidoContador = 1;

function añadirPedidoFlor(cliente: string, cantidad: number, tipoFlores: string): void {
    pedidosFlores.push({ id: idPedidoContador++, cliente, cantidad, tipoFlores, estado: "pendiente" });
    console.log(`[FLORERÍA] Pedido registrado para ${cliente}`);
}

function mostrarPedidosPendientesFlores(): void {
    const pendientes = pedidosFlores.filter(p => p.estado === "pendiente");
    console.log("\n--- PEDIDOS DE FLORES PENDIENTES ---");
    if (pendientes.length === 0) console.log("No hay pedidos pendientes.");
    pendientes.forEach(p => console.log(`ID: ${p.id} | ${p.cliente} | ${p.cantidad} ${p.tipoFlores}`));
    console.log("------------------------------------\n");
}

function programarEnvioFlor(id: number): void {
    console.log(`[FLORERÍA] Programando envío para ID ${id} (5 segundos)...`);
    setTimeout(() => {
        const pedidoEncontrado = pedidosFlores.find(p => p.id === id);
        if (pedidoEncontrado) {
            pedidoEncontrado.estado = "enviado";
            console.log(`\n[FLORERÍA-ENVÍO] ¡Pedido ID: ${id} enviado a ${pedidoEncontrado.cliente}!`);
            mostrarPedidosPendientesFlores();
        }
    }, 5000);
}

// ==========================================
// 3. SEGUROS: Renovación de Pólizas
// ==========================================

interface PolizaSeguro {
    id: string;
    cliente: string;
    montoAsegurado: number;
    fechaRenovacion: Date;
}

const polizasSeguros: PolizaSeguro[] = [];

function añadirPoliza(id: string, cliente: string, montoAsegurado: number, fechaRenovacion: Date): void {
    polizasSeguros.push({ id, cliente, montoAsegurado, fechaRenovacion });
    console.log(`[SEGUROS] Póliza registrada: ${id}`);
}

function mostrarPolizasActivas(): void {
    console.log("\n--- PÓLIZAS DE SEGURO ACTIVAS ---");
    polizasSeguros.forEach(p => console.log(`ID: ${p.id} | ${p.cliente} | Vence: ${p.fechaRenovacion.toLocaleDateString()}`));
    console.log("---------------------------------\n");
}

function programarRenovacionPoliza(id: string): void {
    console.log(`[SEGUROS] Programando renovación para ID ${id} (4 segundos)...`);
    setTimeout(() => {
        const polizaEncontrada = polizasSeguros.find(p => p.id === id);
        if (polizaEncontrada) {
            const nuevaFecha = new Date(polizaEncontrada.fechaRenovacion);
            nuevaFecha.setFullYear(nuevaFecha.getFullYear() + 1);
            polizaEncontrada.fechaRenovacion = nuevaFecha;
            console.log(`\n[SEGUROS-RENOVACIÓN] Póliza ${id} renovada hasta ${polizaEncontrada.fechaRenovacion.toLocaleDateString()}`);
            mostrarPolizasActivas();
        }
    }, 4000);
}

// ==========================================
// 4. REDES SOCIALES: Notificaciones de Amigos
// ==========================================

interface Amigo {
    nombre: string;
    estado: "en línea" | "fuera de línea";
}

const listaAmigos: Amigo[] = [];

/**
 * Añade un nuevo amigo a la red social.
 * @param nombre Nombre del amigo
 * @param estado Estado inicial
 */
function añadirAmigo(nombre: string, estado: "en línea" | "fuera de línea"): void {
    listaAmigos.push({ nombre, estado });
    console.log(`[RED SOCIAL] Amigo añadido: ${nombre} (${estado})`);
}

/**
 * Monitorea el estado de los amigos y notifica conexiones.
 * Se ejecuta automáticamente cada 5 segundos.
 */
function iniciarMonitoreoAmigos(): void {
    console.log("[SISTEMA] Iniciando monitoreo de amigos cada 5 segundos...");

    // Guardaremos el estado anterior para detectar el cambio a "en línea"
    const estadoAnterior = new Map<string, string>();
    listaAmigos.forEach(a => estadoAnterior.set(a.nombre, a.estado));

    setInterval(() => {
        console.log("\n[MONITOREO] Verificando estados...");

        listaAmigos.forEach(amigo => {
            const anterior = estadoAnterior.get(amigo.nombre);

            // Si el amigo se pone en línea y antes estaba fuera de línea, notificamos
            if (amigo.estado === "en línea" && anterior === "fuera de línea") {
                console.log(`[NOTIFICACIÓN] ¡Tu amigo ${amigo.nombre} se acaba de conectar! 🟢`);
            }

            // Actualizar el historial para la próxima verificación
            estadoAnterior.set(amigo.nombre, amigo.estado);
        });

        // Simulación: Cambiar aleatoriamente el estado de un amigo para ver la notificación
        if (listaAmigos.length > 0) {
            const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
            const amigoAzar = listaAmigos[indiceAleatorio];
            if (amigoAzar) {
                amigoAzar.estado = Math.random() > 0.5 ? "en línea" : "fuera de línea";
                console.log(`[SIMULACIÓN] ${amigoAzar.nombre} cambió su estado a: ${amigoAzar.estado}`);
            }
        }

    }, 5000);
}

// ==========================================
// 5. BANCO: Transferencias Programadas
// ==========================================

interface CuentaBancaria {
    id: number;
    propietario: string;
    saldo: number;
    estado: "activo" | "inactivo";
}

const cuentasBancarias: CuentaBancaria[] = [];
let contadorIdCuenta = 1;

/**
 * Añade una nueva cuenta al sistema del banco.
 * @param propietario Nombre del dueño de la cuenta
 * @param saldoInicial Saldo de apertura
 */
function añadirCuenta(propietario: string, saldoInicial: number): void {
    cuentasBancarias.push({
        id: contadorIdCuenta++,
        propietario,
        saldo: saldoInicial,
        estado: "activo"
    });
    console.log(`[BANCO] Cuenta creada para ${propietario} (ID: ${contadorIdCuenta - 1}) con saldo S/. ${saldoInicial}`);
}

/**
 * Muestra todas las cuentas registradas en el banco.
 */
function mostrarCuentas(): void {
    console.log("\n--- ESTADO DE CUENTAS BANCARIAS ---");
    if (cuentasBancarias.length === 0) {
        console.log("No hay cuentas registradas.");
    } else {
        cuentasBancarias.forEach(c => {
            console.log(`ID: ${c.id} | Propietario: ${c.propietario} | Saldo: S/. ${c.saldo} | Estado: ${c.estado}`);
        });
    }
    console.log("-----------------------------------\n");
}

/**
 * Realiza una transferencia entre dos cuentas después de 8 segundos.
 * @param idOrigen ID de la cuenta que envía el dinero
 * @param idDestino ID de la cuenta que recibe
 * @param monto Cantidad a transferir
 */
function realizarTransferencia(idOrigen: number, idDestino: number, monto: number): void {
    const cuentaOrigen = cuentasBancarias.find(c => c.id === idOrigen);
    const cuentaDestino = cuentasBancarias.find(c => c.id === idDestino);

    if (!cuentaOrigen || !cuentaDestino) {
        console.error("[BANCO-ERROR] Una o ambas cuentas no existen.");
        return;
    }

    if (cuentaOrigen.estado === "inactivo" || cuentaDestino.estado === "inactivo") {
        console.error("[BANCO-ERROR] Operación denegada. Una de las cuentas está inactiva.");
        return;
    }

    if (cuentaOrigen.saldo < monto) {
        console.error(`[BANCO-ERROR] Saldo insuficiente en la cuenta de ${cuentaOrigen.propietario}.`);
        return;
    }

    console.log(`[BANCO-PROCESO] Iniciando transferencia de S/. ${monto} desde ${cuentaOrigen.propietario} hacia ${cuentaDestino.propietario}...`);
    console.log("[SISTEMA] La transferencia se completará en 8 segundos.");

    setTimeout(() => {
        const cOrigen = cuentasBancarias.find(c => c.id === idOrigen);
        const cDestino = cuentasBancarias.find(c => c.id === idDestino);

        if (cOrigen && cDestino) {
            cOrigen.saldo -= monto;
            cDestino.saldo += monto;
            console.log(`\n[BANCO-ÉXITO] ¡Transferencia completada!`);
            console.log(`Origen (${cOrigen.propietario}): -S/. ${monto} | Destino (${cDestino.propietario}): +S/. ${monto}`);
            mostrarCuentas();
        }
    }, 8000);
}

// ==========================================
// 6. ENCAPSULAMIENTO: Clase CuentaBancaria
// ==========================================

class CuentaBancariaClase {
    // Atributo privado: Solo accesible dentro de esta clase
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    /**
     * Permite consultar el saldo actual de la cuenta.
     * @returns El saldo actual
     */
    public consultarSaldo(): number {
        return this.saldo;
    }

    /**
     * Permite depositar dinero en la cuenta.
     * @param monto Cantidad a depositar
     */
    public depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
            console.log(`[DEPÓSITO] Se ha depositado S/. ${monto}. Nuevo saldo: S/. ${this.saldo}`);
        } else {
            console.error("[ERROR] El monto a depositar debe ser mayor que cero.");
        }
    }
}

// ==========================================
// 7. GENÉRICOS: Invertir Tuplas
// ==========================================

/**
 * Función genérica que invierte los elementos de una tupla de dos elementos.
 * @template T Tipo del primer elemento
 * @template U Tipo del segundo elemento
 * @param tupla Tupla de entrada [T, U]
 * @returns Nueva tupla invertida [U, T]
 */
function invertirTupla<T, U>(tupla: [T, U]): [U, T] {
    const [primero, segundo] = tupla;
    return [segundo, primero];
}

// ==========================================
// 8. NAVE ESPACIAL: Gestión de Recursos
// ==========================================

// Interfaz para los tipos de recursos recolectables
interface Recursos {
    oxigeno: number;
    minerales: number;
    agua: number;
}

// Tupla para representar coordenadas espaciales [x, y, z]
type Coordenadas = [number, number, number];

class NaveEspacial {
    private combustible: number;
    private capacidadDeCarga: number;
    private recursosActualmenteRecolectados: Recursos;
    private posicionActual: Coordenadas;

    constructor(combustibleInicial: number, capacidadMaxima: number) {
        this.combustible = combustibleInicial;
        this.capacidadDeCarga = capacidadMaxima;
        this.recursosActualmenteRecolectados = { oxigeno: 0, minerales: 0, agua: 0 };
        this.posicionActual = [0, 0, 0];
        console.log(`[NAVE] Sistema iniciado. Combustible: ${this.combustible}L | Capacidad: ${this.capacidadDeCarga}kg`);
    }

    /**
     * Viaja a un planeta destino calculando la distancia y el combustible necesario.
     * @param planeta Nombre del planeta
     * @param destino Coordenadas de destino
     */
    public viajar(planeta: string, destino: Coordenadas): void {
        const [x1, y1, z1] = this.posicionActual;
        const [x2, y2, z2] = destino;

        // Distancia euclidiana aproximada
        const distancia = Math.sqrt(
            Math.pow(x2 - x1, 2) +
            Math.pow(y2 - y1, 2) +
            Math.pow(z2 - z1, 2)
        );

        const combustibleRequerido = Math.ceil(distancia * 0.5); // Gasto de 0.5L por unidad de distancia

        if (this.combustible >= combustibleRequerido) {
            this.combustible -= combustibleRequerido;
            this.posicionActual = destino;
            console.log(`\n[VIAJE] Llegamos a ${planeta}. Distancia recorrida: ${distancia.toFixed(2)}.`);
            console.log(`[VIAJE] Combustible restante: ${this.combustible}L.`);
        } else {
            console.error(`\n[ERROR-NAVE] No hay suficiente combustible para viajar a ${planeta}. Requerido: ${combustibleRequerido}L.`);
        }
    }

    /**
     * Recolecta una cantidad específica de un recurso.
     * @param tipo Tipo de recurso
     * @param cantidad Cantidad en kg
     */
    public recolectarRecursos(tipo: keyof Recursos, cantidad: number): void {
        const pesoActual = this.recursosActualmenteRecolectados.oxigeno +
            this.recursosActualmenteRecolectados.minerales +
            this.recursosActualmenteRecolectados.agua;

        if (pesoActual + cantidad <= this.capacidadDeCarga) {
            this.recursosActualmenteRecolectados[tipo] += cantidad;
            console.log(`[RECOLECCIÓN] Recolectados ${cantidad}kg de ${tipo}.`);
        } else {
            const espacioLibre = this.capacidadDeCarga - pesoActual;
            console.warn(`[AVISO] Bodega llena o espacio insuficiente. Solo se recolectaron ${espacioLibre}kg de ${tipo}.`);
            this.recursosActualmenteRecolectados[tipo] += espacioLibre;
        }
    }

    public gestionarCombustible(cantidad: number): void {
        this.combustible += cantidad;
        console.log(`[REABASTECIMIENTO] Se han cargado ${cantidad}L de combustible. Total: ${this.combustible}L.`);
    }

    public mostrarInventario(): void {
        console.log("\n--- INVENTARIO DE LA NAVE ---");
        console.log(`Oxígeno: ${this.recursosActualmenteRecolectados.oxigeno}kg`);
        console.log(`Minerales: ${this.recursosActualmenteRecolectados.minerales}kg`);
        console.log(`Agua: ${this.recursosActualmenteRecolectados.agua}kg`);
        console.log(`Carga Total: ${this.recursosActualmenteRecolectados.oxigeno + this.recursosActualmenteRecolectados.minerales + this.recursosActualmenteRecolectados.agua}kg / ${this.capacidadDeCarga}kg`);
        console.log("-----------------------------\n");
    }
}

// ==========================================
// 9. PAC-MAN: Herencia y Polimorfismo
// ==========================================

interface EntidadMovible {
    moverse(direccion: string): void;
}

abstract class Personaje implements EntidadMovible {
    protected nombre: string;
    protected x: number;
    protected y: number;

    constructor(nombre: string, x: number, y: number) {
        this.nombre = nombre;
        this.x = x;
        this.y = y;
    }

    // Método abstracto: Cada subclase debe implementarlo a su manera
    public abstract moverse(direccion: string): void;

    public mostrarPosicion(): void {
        console.log(`[MAPA] ${this.nombre} está en la posición (${this.x}, ${this.y})`);
    }
}

class PacMan extends Personaje {
    private puntosComidos: number = 0;

    constructor(x: number, y: number) {
        super("Pac-Man", x, y);
    }

    public moverse(direccion: string): void {
        console.log(`[PAC-MAN] Moviéndose hacia ${direccion}... ¡Waka Waka!`);
        this.y += 1; // Simulación de movimiento
        this.puntosComidos++;
    }

    public comerFruta(): void {
        console.log("[PAC-MAN] ¡Se comió una cereza! 🍒 +100 puntos.");
    }
}

class Fantasma extends Personaje {
    private color: string;

    constructor(nombre: string, color: string, x: number, y: number) {
        super(nombre, x, y);
        this.color = color;
    }

    public moverse(direccion: string): void {
        console.log(`[FANTASMA] El fantasma ${this.nombre} (${this.color}) planea hacia ${direccion}...`);
        this.x += 1; // Simulación de movimiento
    }

    public cambiarColor(nuevoColor: string): void {
        this.color = nuevoColor;
        console.log(`[FANTASMA] Peligro: ${this.nombre} ahora es de color ${nuevoColor} 😱`);
    }
}

// ==========================================
// 10. TIENDA DE BELLEZA: Gestión de Inventario
// ==========================================

class Producto {
    constructor(
        public nombre: string,
        public precio: number,
        public categoria: string
    ) { }

    public mostrarDetalles(): void {
        console.log(`[PRODUCTO] ${this.nombre} | Categoría: ${this.categoria} | Precio: S/. ${this.precio}`);
    }
}

class Cosmetico extends Producto {
    constructor(nombre: string, precio: number, public tono: string) {
        super(nombre, precio, "Cosmético");
    }

    public override mostrarDetalles(): void {
        console.log(`[COSMÉTICO] ${this.nombre} (Tono: ${this.tono}) | Precio: S/. ${this.precio}`);
    }
}

class TratamientoCapilar extends Producto {
    constructor(nombre: string, precio: number, public tipoCabello: string) {
        super(nombre, precio, "Capilar");
    }

    public override mostrarDetalles(): void {
        console.log(`[CAPILAR] ${this.nombre} (Para: ${this.tipoCabello}) | Precio: S/. ${this.precio}`);
    }
}

class InventarioTienda {
    private productos: Producto[] = [];

    public agregarProducto(producto: Producto): void {
        this.productos.push(producto);
        console.log(`[INVENTARIO] Agregado: ${producto.nombre}`);
    }

    public eliminarProducto(nombre: string): void {
        const index = this.productos.findIndex(p => p.nombre.toLowerCase() === nombre.toLowerCase());
        if (index !== -1) {
            const eliminado = this.productos.splice(index, 1)[0];
            console.log(`[INVENTARIO] Producto eliminado: ${eliminado?.nombre}`);
        } else {
            console.warn(`[INVENTARIO] No se encontró el producto: ${nombre}`);
        }
    }

    public buscarPorCategoria(categoria: string): Producto[] {
        return this.productos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
    }

    public mostrarInventarioCompleto(): void {
        console.log("\n--- INVENTARIO TIENDA DE BELLEZA ---");
        if (this.productos.length === 0) {
            console.log("El inventario está vacío.");
        } else {
            this.productos.forEach(p => p.mostrarDetalles());
        }
        console.log("------------------------------------\n");
    }
}

// ==========================================
// 11. PELUQUERÍA: Sistema de Reservas
// ==========================================

class ServicioPeluqueria {
    constructor(
        public nombre: string,
        public duracion: number, // en minutos
        public precio: number
    ) { }

    public mostrarDetalles(): void {
        console.log(`[SERVICIO] ${this.nombre} | Duración: ${this.duracion}min | Precio: S/. ${this.precio}`);
    }
}

class CorteDeCabello extends ServicioPeluqueria {
    constructor(precio: number) {
        super("Corte de Cabello", 30, precio);
    }
}

class Manicura extends ServicioPeluqueria {
    constructor(precio: number) {
        super("Manicura", 45, precio);
    }
}

class ClientePeluqueria {
    constructor(public nombre: string, public telefono: string) { }
}

class ReservaPeluqueria {
    constructor(
        public cliente: ClientePeluqueria,
        public servicio: ServicioPeluqueria,
        public fecha: string,
        public hora: string
    ) { }
}

class AgendaPeluqueria {
    private reservas: ReservaPeluqueria[] = [];

    /**
     * Intenta registrar una reserva si el horario está disponible.
     * @param cliente Instancia de Cliente
     * @param servicio Instancia de Servicio (Polimorfismo)
     * @param fecha Fecha de la reserva
     * @param hora Hora de la reserva
     */
    public agendarCita(cliente: ClientePeluqueria, servicio: ServicioPeluqueria, fecha: string, hora: string): void {
        const yaOcupado = this.reservas.some(r => r.fecha === fecha && r.hora === hora);

        if (yaOcupado) {
            console.error(`[ERROR-AGENDA] El horario ${hora} del ${fecha} ya está reservado.`);
            return;
        }

        const nuevaReserva = new ReservaPeluqueria(cliente, servicio, fecha, hora);
        this.reservas.push(nuevaReserva);
        console.log(`[AGENDA] ¡Éxito! Reserva confirmada para ${cliente.nombre}: ${servicio.nombre} a las ${hora}.`);
    }

    public mostrarReservas(): void {
        console.log("\n--- AGENDA DE LA PELUQUERÍA ---");
        if (this.reservas.length === 0) {
            console.log("No hay reservas registradas.");
        } else {
            this.reservas.forEach(r => {
                console.log(`[${r.fecha} ${r.hora}] Cliente: ${r.cliente.nombre} | Servicio: ${r.servicio.nombre} | S/. ${r.servicio.precio}`);
            });
        }
        console.log("-------------------------------\n");
    }
}

// ==========================================
// EJECUCIÓN CONSOLIDADA
// ==========================================

console.log("=== INICIANDO SISTEMA CONSOLIDADO ===\n");

// 1. Mueblería
añadirMueble(1, "Silla Oficina", 250);
mostrarInventarioMuebles();
actualizarPrecioMueble(1, 220);

// 2. Florería
añadirPedidoFlor("Juan Manuel", 10, "Lirios");
mostrarPedidosPendientesFlores();
programarEnvioFlor(1);

// 3. Seguros
añadirPoliza("SEC-001", "Marina Solis", 120000, new Date("2025-12-31"));
mostrarPolizasActivas();
programarRenovacionPoliza("SEC-001");

// 4. Redes Sociales
añadirAmigo("Carlos", "fuera de línea");
añadirAmigo("Ana", "en línea");
añadirAmigo("Luis", "fuera de línea");
iniciarMonitoreoAmigos();

// 5. Banco
añadirCuenta("Pedro Picapiedra", 1000);
añadirCuenta("Pablo Marmol", 500);
mostrarCuentas();
realizarTransferencia(1, 2, 300);

// 6. Encapsulamiento
console.log("\n[ENCAPSULAMIENTO] Probando Clase CuentaBancaria...");
const miCuenta = new CuentaBancariaClase(100);
console.log(`Saldo inicial: S/. ${miCuenta.consultarSaldo()}`);
miCuenta.depositar(50);
miCuenta.depositar(75);
console.log(`Saldo final: S/. ${miCuenta.consultarSaldo()}`);

// 7. Genéricos
console.log("\n[LÓGICA] Probando Función Genérica (Invertir Tuplas)...");
const tuplaOriginal: [string, number] = ["TypeScript", 2026];
const tuplaInvertida = invertirTupla(tuplaOriginal);

console.log(`Original:  [${tuplaOriginal[0]}, ${tuplaOriginal[1]}] (Tipo: ${typeof tuplaOriginal[0]}, ${typeof tuplaOriginal[1]})`);
console.log(`Invertida: [${tuplaInvertida[0]}, ${tuplaInvertida[1]}] (Tipo: ${typeof tuplaInvertida[0]}, ${typeof tuplaInvertida[1]})`);

const tuplaBooleana: [boolean, string] = [true, "Activo"];
const tuplaBoolInvertida = invertirTupla(tuplaBooleana);
console.log(`Otra Prueba (Bool): [${tuplaBoolInvertida[0]}, ${tuplaBoolInvertida[1]}]`);

// 8. Nave Espacial
console.log("\n[MISIÓN] Iniciando aventura espacial...");
const miNave = new NaveEspacial(100, 500); // 100L de combustible, 500kg de carga

const coordenadasMarte: Coordenadas = [10, 25, 40];
const coordenadasEuropa: Coordenadas = [100, 200, 300];

miNave.viajar("Marte", coordenadasMarte);
miNave.recolectarRecursos("minerales", 150);
miNave.recolectarRecursos("agua", 100);
miNave.mostrarInventario();

miNave.viajar("Europa", coordenadasEuropa); // Este viaje será largo
miNave.recolectarRecursos("oxigeno", 300); // Superará la carga
miNave.mostrarInventario();

miNave.gestionarCombustible(50);

// 9. Pac-Man
console.log("\n[PAC-MAN] Iniciando partida...");
const heroe = new PacMan(1, 1);
const enemigo = new Fantasma("Blinky", "Rojo", 5, 5);

const personajes: Personaje[] = [heroe, enemigo];

// Polimorfismo en acción: Diferente comportamiento al llamar al mismo método 'moverse'
personajes.forEach(p => {
    p.moverse("Arriba");
    p.mostrarPosicion();
});

heroe.comerFruta();
enemigo.cambiarColor("Azul");

// 10. Tienda de Belleza
console.log("\n[TIENDA] Iniciando gestión de inventario...");
const miInventario = new InventarioTienda();

miInventario.agregarProducto(new Cosmetico("Labial Mate", 45, "Rojo Intenso"));
miInventario.agregarProducto(new TratamientoCapilar("Shampoo Keratina", 60, "Cabello Seco"));
miInventario.agregarProducto(new Cosmetico("Base Fluida", 85, "Beige"));

miInventario.mostrarInventarioCompleto();

console.log("[BÚSQUEDA] Buscando productos de categoría 'Cosmético'...");
const cosmeticos = miInventario.buscarPorCategoria("Cosmético");
cosmeticos.forEach(c => c.mostrarDetalles());

miInventario.eliminarProducto("Labial Mate");
miInventario.mostrarInventarioCompleto();

// 11. Peluquería
console.log("\n[PELUQUERÍA] Iniciando sistema de reservas...");
const agenda = new AgendaPeluqueria();
const cliente1 = new ClientePeluqueria("Ramiro", "987654321");
const cliente2 = new ClientePeluqueria("Lucía", "912345678");

const corte = new CorteDeCabello(35);
const manicura = new Manicura(50);

agenda.agendarCita(cliente1, corte, "2026-03-01", "10:00");
agenda.agendarCita(cliente2, manicura, "2026-03-01", "11:00");

// Intento de reserva en horario ocupado (Prueba de Encapsulamiento/Lógica)
console.log("[PRUEBA] Intentando reservar en horario ocupado...");
agenda.agendarCita(new ClientePeluqueria("Pedro", "000"), corte, "2026-03-01", "10:00");

agenda.mostrarReservas();
