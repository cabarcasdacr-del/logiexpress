import { NextResponse } from "next/server";
import { pedidosIniciales, type Pedido } from "@/lib/mock-data";

// Almacenamiento en memoria
let pedidos = [...pedidosIniciales];

// GET - Obtener pedido por ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const pedido = pedidos.find((p) => p.id === id);

  if (!pedido) {
    return NextResponse.json(
      { success: false, error: "Pedido no encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: pedido,
  });
}

// PATCH - Actualizar estado del pedido
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const pedidoIndex = pedidos.findIndex((p) => p.id === id);

    if (pedidoIndex === -1) {
      return NextResponse.json(
        { success: false, error: "Pedido no encontrado" },
        { status: 404 }
      );
    }

    // Validar estado
    const estadosValidos: Pedido["estado"][] = ["pendiente", "en_camino", "entregado", "cancelado"];
    if (body.estado && !estadosValidos.includes(body.estado)) {
      return NextResponse.json(
        { success: false, error: "Estado no válido" },
        { status: 400 }
      );
    }

    // Actualizar pedido
    pedidos[pedidoIndex] = {
      ...pedidos[pedidoIndex],
      ...body,
    };

    return NextResponse.json({
      success: true,
      data: pedidos[pedidoIndex],
      message: "Pedido actualizado exitosamente",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al actualizar el pedido" },
      { status: 400 }
    );
  }
}

// DELETE - Eliminar pedido
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const pedidoIndex = pedidos.findIndex((p) => p.id === id);

  if (pedidoIndex === -1) {
    return NextResponse.json(
      { success: false, error: "Pedido no encontrado" },
      { status: 404 }
    );
  }

  const pedidoEliminado = pedidos.splice(pedidoIndex, 1)[0];

  return NextResponse.json({
    success: true,
    data: pedidoEliminado,
    message: "Pedido eliminado exitosamente",
  });
}
