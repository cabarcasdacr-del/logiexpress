import { NextResponse } from "next/server";
import { repartidoresIniciales } from "@/lib/mock-data";

// Almacenamiento en memoria para simular base de datos
let repartidores = [...repartidoresIniciales];

// GET - Obtener todos los repartidores
export async function GET() {
  return NextResponse.json({
    success: true,
    data: repartidores,
    total: repartidores.length,
    conectados: repartidores.filter((r) => r.estado !== "offline").length,
    timestamp: new Date().toISOString(),
  });
}

// POST - Agregar nuevo repartidor
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const nuevoRepartidor = {
      id: `REP-${String(repartidores.length + 1).padStart(3, "0")}`,
      nombre: body.nombre,
      estado: "offline" as const,
      entregas: 0,
      entregasCompletadas: 0,
      ubicacion: body.ubicacion || { lat: 10.4, lng: -75.5 },
      vehiculo: body.vehiculo || "Sin asignar",
    };

    repartidores.push(nuevoRepartidor);

    return NextResponse.json({
      success: true,
      data: nuevoRepartidor,
      message: "Repartidor agregado exitosamente",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al agregar el repartidor" },
      { status: 400 }
    );
  }
}
