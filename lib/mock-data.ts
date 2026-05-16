// Datos simulados para el sistema LogiExpress Caribe
// Estos datos representan la información que normalmente vendría de una base de datos

export interface Pedido {
  id: string;
  cliente: string;
  direccion: string;
  estado: "pendiente" | "en_camino" | "entregado" | "cancelado";
  repartidorId: string | null;
  fechaCreacion: string;
  prioridad: "alta" | "media" | "baja";
}

export interface Repartidor {
  id: string;
  nombre: string;
  estado: "online" | "offline" | "en_ruta";
  entregas: number;
  entregasCompletadas: number;
  ubicacion: {
    lat: number;
    lng: number;
  };
  vehiculo: string;
}

export interface KPIData {
  pedidosActivos: number;
  entregasRealizadas: number;
  repartidoresConectados: number;
  tiempoPromedioEntrega: number;
  eficienciaRutas: number;
}

// Pedidos simulados
export const pedidosIniciales: Pedido[] = [
  {
    id: "PED-001",
    cliente: "María García",
    direccion: "Cra 3 #25-40, Bocagrande",
    estado: "en_camino",
    repartidorId: "REP-001",
    fechaCreacion: "2024-01-15 08:30",
    prioridad: "alta"
  },
  {
    id: "PED-002",
    cliente: "Carlos Mendoza",
    direccion: "Calle 30 #18-22, Manga",
    estado: "pendiente",
    repartidorId: null,
    fechaCreacion: "2024-01-15 09:15",
    prioridad: "media"
  },
  {
    id: "PED-003",
    cliente: "Ana Rodríguez",
    direccion: "Av. San Martín #45-12, Pie de la Popa",
    estado: "entregado",
    repartidorId: "REP-002",
    fechaCreacion: "2024-01-15 07:45",
    prioridad: "baja"
  },
  {
    id: "PED-004",
    cliente: "Juan Pérez",
    direccion: "Cra 21 #33-18, Getsemaní",
    estado: "en_camino",
    repartidorId: "REP-003",
    fechaCreacion: "2024-01-15 10:00",
    prioridad: "alta"
  },
  {
    id: "PED-005",
    cliente: "Laura Torres",
    direccion: "Calle 70 #10-55, Crespo",
    estado: "pendiente",
    repartidorId: null,
    fechaCreacion: "2024-01-15 10:30",
    prioridad: "media"
  },
  {
    id: "PED-006",
    cliente: "Roberto Silva",
    direccion: "Av. Pedro de Heredia #78-90, Centro",
    estado: "entregado",
    repartidorId: "REP-001",
    fechaCreacion: "2024-01-15 06:00",
    prioridad: "alta"
  },
  {
    id: "PED-007",
    cliente: "Patricia Gómez",
    direccion: "Cra 15 #50-30, Castillogrande",
    estado: "pendiente",
    repartidorId: null,
    fechaCreacion: "2024-01-15 11:00",
    prioridad: "baja"
  },
  {
    id: "PED-008",
    cliente: "Miguel Ángel Díaz",
    direccion: "Calle 24 #8-15, San Diego",
    estado: "en_camino",
    repartidorId: "REP-004",
    fechaCreacion: "2024-01-15 09:45",
    prioridad: "media"
  }
];

// Repartidores simulados con ubicaciones en Cartagena
export const repartidoresIniciales: Repartidor[] = [
  {
    id: "REP-001",
    nombre: "Andrés Martínez",
    estado: "en_ruta",
    entregas: 45,
    entregasCompletadas: 42,
    ubicacion: { lat: 10.4000, lng: -75.5100 },
    vehiculo: "Moto Honda CB125"
  },
  {
    id: "REP-002",
    nombre: "Jessica López",
    estado: "online",
    entregas: 38,
    entregasCompletadas: 36,
    ubicacion: { lat: 10.4150, lng: -75.5250 },
    vehiculo: "Moto Yamaha FZ"
  },
  {
    id: "REP-003",
    nombre: "David Herrera",
    estado: "en_ruta",
    entregas: 52,
    entregasCompletadas: 50,
    ubicacion: { lat: 10.4250, lng: -75.5400 },
    vehiculo: "Moto Suzuki GN125"
  },
  {
    id: "REP-004",
    nombre: "Camila Vargas",
    estado: "en_ruta",
    entregas: 30,
    entregasCompletadas: 28,
    ubicacion: { lat: 10.3950, lng: -75.4900 },
    vehiculo: "Moto AKT TT125"
  },
  {
    id: "REP-005",
    nombre: "Fernando Castro",
    estado: "offline",
    entregas: 25,
    entregasCompletadas: 24,
    ubicacion: { lat: 10.4100, lng: -75.5000 },
    vehiculo: "Moto Bajaj Pulsar"
  }
];

// Función para calcular KPIs
export function calcularKPIs(pedidos: Pedido[], repartidores: Repartidor[]): KPIData {
  const pedidosActivos = pedidos.filter(p => p.estado === "pendiente" || p.estado === "en_camino").length;
  const entregasRealizadas = pedidos.filter(p => p.estado === "entregado").length;
  const repartidoresConectados = repartidores.filter(r => r.estado !== "offline").length;
  
  return {
    pedidosActivos,
    entregasRealizadas,
    repartidoresConectados,
    tiempoPromedioEntrega: 28, // minutos (simulado)
    eficienciaRutas: 94 // porcentaje (simulado)
  };
}

// Función para obtener color según estado del pedido
export function getEstadoColor(estado: Pedido["estado"]): string {
  const colores = {
    pendiente: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    en_camino: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    entregado: "bg-green-500/20 text-green-400 border-green-500/30",
    cancelado: "bg-red-500/20 text-red-400 border-red-500/30"
  };
  return colores[estado];
}

// Función para obtener texto de estado
export function getEstadoTexto(estado: Pedido["estado"]): string {
  const textos = {
    pendiente: "Pendiente",
    en_camino: "En Camino",
    entregado: "Entregado",
    cancelado: "Cancelado"
  };
  return textos[estado];
}

// Función para obtener color de prioridad
export function getPrioridadColor(prioridad: Pedido["prioridad"]): string {
  const colores = {
    alta: "bg-red-500/20 text-red-400",
    media: "bg-yellow-500/20 text-yellow-400",
    baja: "bg-gray-500/20 text-gray-400"
  };
  return colores[prioridad];
}
