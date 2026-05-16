import { NextResponse } from "next/server";
import { pedidosIniciales, repartidoresIniciales, calcularKPIs } from "@/lib/mock-data";

// GET - Obtener KPIs del sistema
export async function GET() {
  const kpis = calcularKPIs(pedidosIniciales, repartidoresIniciales);

  // Agregar métricas adicionales para reportes
  const reporteCompleto = {
    ...kpis,
    pedidosPorEstado: {
      pendientes: pedidosIniciales.filter((p) => p.estado === "pendiente").length,
      enCamino: pedidosIniciales.filter((p) => p.estado === "en_camino").length,
      entregados: pedidosIniciales.filter((p) => p.estado === "entregado").length,
      cancelados: pedidosIniciales.filter((p) => p.estado === "cancelado").length,
    },
    repartidoresPorEstado: {
      online: repartidoresIniciales.filter((r) => r.estado === "online").length,
      enRuta: repartidoresIniciales.filter((r) => r.estado === "en_ruta").length,
      offline: repartidoresIniciales.filter((r) => r.estado === "offline").length,
    },
    entregasTotales: repartidoresIniciales.reduce((acc, r) => acc + r.entregasCompletadas, 0),
    promedioEntregasPorRepartidor: Math.round(
      repartidoresIniciales.reduce((acc, r) => acc + r.entregasCompletadas, 0) /
        repartidoresIniciales.length
    ),
  };

  return NextResponse.json({
    success: true,
    data: reporteCompleto,
    timestamp: new Date().toISOString(),
  });
}
