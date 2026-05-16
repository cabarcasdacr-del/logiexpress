import { NextResponse } from "next/server";
import { pedidosIniciales } from "@/lib/mock-data";

// Almacenamiento en memoria para simular base de datos
let pedidos = [...pedidosIniciales];

// GET - Obtener todos los pedidos
export async function GET() {
  return NextResponse.json({
    success: true,
    data: pedidos,
    total: pedidos.length,
    timestamp: new Date().toISOString(),
  });
}

// POST - Crear nuevo pedido
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const nuevoPedido = {
      id: `PED-${String(pedidos.length + 1).padStart(3, "0")}`,
      cliente: body.cliente,
      direccion: body.direccion,
      estado: "pendiente" as const,
      repartidorId: null,
      fechaCreacion: new Date().toLocaleString("es-CO"),
      prioridad: body.prioridad || "media" as const,
    };

    pedidos.push(nuevoPedido);

    return NextResponse.json({
      success: true,
      data: nuevoPedido,
      message: "Pedido creado exitosamente",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al crear el pedido" },
      { status: 400 }
    );
  }
}
