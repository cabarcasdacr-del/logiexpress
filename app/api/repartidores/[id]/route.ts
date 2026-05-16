import { NextResponse } from "next/server";
import { repartidoresIniciales, type Repartidor } from "@/lib/mock-data";

// Almacenamiento en memoria
let repartidores = [...repartidoresIniciales];

// GET - Obtener repartidor por ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const repartidor = repartidores.find((r) => r.id === id);

  if (!repartidor) {
    return NextResponse.json(
      { success: false, error: "Repartidor no encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: repartidor,
  });
}

// PATCH - Actualizar repartidor
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const repartidorIndex = repartidores.findIndex((r) => r.id === id);

    if (repartidorIndex === -1) {
      return NextResponse.json(
        { success: false, error: "Repartidor no encontrado" },
        { status: 404 }
      );
    }

    // Validar estado si se proporciona
    const estadosValidos: Repartidor["estado"][] = ["online", "offline", "en_ruta"];
    if (body.estado && !estadosValidos.includes(body.estado)) {
      return NextResponse.json(
        { success: false, error: "Estado no válido" },
        { status: 400 }
      );
    }

    // Actualizar repartidor
    repartidores[repartidorIndex] = {
      ...repartidores[repartidorIndex],
      ...body,
    };

    return NextResponse.json({
      success: true,
      data: repartidores[repartidorIndex],
      message: "Repartidor actualizado exitosamente",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al actualizar el repartidor" },
      { status: 400 }
    );
  }
}
