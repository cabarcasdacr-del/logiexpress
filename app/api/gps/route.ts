import { NextResponse } from "next/server";
import { repartidoresIniciales } from "@/lib/mock-data";

// Simular datos GPS en tiempo real
// En producción, estos datos vendrían de dispositivos GPS reales

export async function GET() {
  // Simular pequeñas variaciones en las ubicaciones para efecto de tiempo real
  const ubicacionesGPS = repartidoresIniciales
    .filter((r) => r.estado !== "offline")
    .map((repartidor) => {
      // Agregar pequeña variación aleatoria para simular movimiento
      const variacionLat = (Math.random() - 0.5) * 0.002;
      const variacionLng = (Math.random() - 0.5) * 0.002;

      return {
        id: repartidor.id,
        nombre: repartidor.nombre,
        estado: repartidor.estado,
        ubicacion: {
          lat: repartidor.ubicacion.lat + variacionLat,
          lng: repartidor.ubicacion.lng + variacionLng,
        },
        velocidad: repartidor.estado === "en_ruta" ? Math.floor(Math.random() * 30) + 10 : 0,
        ultimaActualizacion: new Date().toISOString(),
      };
    });

  return NextResponse.json({
    success: true,
    data: ubicacionesGPS,
    timestamp: new Date().toISOString(),
    mensaje: "Datos GPS actualizados",
  });
}
