"use client";

import { useEffect, useState } from "react";
import { MapPin, Navigation, Truck, Radio } from "lucide-react";
import type { Repartidor } from "@/lib/mock-data";

interface GPSMapProps {
  repartidores: Repartidor[];
}

export function GPSMap({ repartidores }: GPSMapProps) {
  const [tiempo, setTiempo] = useState(new Date());
  const [repartidorSeleccionado, setRepartidorSeleccionado] = useState<string | null>(null);

  // Actualizar reloj cada segundo para simular tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setTiempo(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const repartidoresActivos = repartidores.filter((r) => r.estado !== "offline");

  // Convertir coordenadas a posición en el mapa (simulación)
  const coordToPosition = (lat: number, lng: number) => {
    // Cartagena aproximadamente: 10.39 - 10.43 lat, -75.54 - -75.49 lng
    const minLat = 10.38;
    const maxLat = 10.44;
    const minLng = -75.55;
    const maxLng = -75.48;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;

    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Navigation className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Monitoreo GPS en Tiempo Real</h2>
            <p className="text-xs text-muted-foreground">Cartagena de Indias, Colombia</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-primary gps-pulse" />
            <span className="text-xs text-muted-foreground font-mono">
              {tiempo.toLocaleTimeString("es-CO")}
            </span>
          </div>
          <div className="bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-green-400">
              {repartidoresActivos.length} activos
            </span>
          </div>
        </div>
      </div>

      {/* Mapa simulado */}
      <div className="relative h-[350px] bg-secondary/30 overflow-hidden">
        {/* Grid de fondo para simular calles */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-muted-foreground"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Zonas de la ciudad (simulación visual) */}
        <div className="absolute inset-0">
          {/* Zona Centro */}
          <div className="absolute top-[30%] left-[40%] w-20 h-20 bg-blue-500/5 rounded-full border border-blue-500/20" />
          {/* Zona Bocagrande */}
          <div className="absolute bottom-[20%] left-[20%] w-16 h-16 bg-green-500/5 rounded-full border border-green-500/20" />
          {/* Zona Manga */}
          <div className="absolute top-[50%] right-[25%] w-14 h-14 bg-yellow-500/5 rounded-full border border-yellow-500/20" />
        </div>

        {/* Rutas simuladas */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {repartidoresActivos.map((rep) => {
            const pos = coordToPosition(rep.ubicacion.lat, rep.ubicacion.lng);
            // Simular ruta desde posición actual hacia el centro
            return (
              <path
                key={`ruta-${rep.id}`}
                d={`M ${pos.x}% ${pos.y}% Q ${pos.x + 10}% ${pos.y - 15}% 50% 50%`}
                stroke={rep.estado === "en_ruta" ? "#22c55e" : "#3b82f6"}
                strokeWidth="2"
                strokeDasharray="5,5"
                fill="none"
                opacity="0.4"
              />
            );
          })}
        </svg>

        {/* Marcadores de repartidores */}
        {repartidores.map((rep) => {
          const pos = coordToPosition(rep.ubicacion.lat, rep.ubicacion.lng);
          const isActive = rep.estado !== "offline";
          const isSelected = repartidorSeleccionado === rep.id;

          return (
            <button
              key={rep.id}
              onClick={() => setRepartidorSeleccionado(isSelected ? null : rep.id)}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                isActive ? "z-10" : "z-0 opacity-50"
              } ${isSelected ? "scale-125 z-20" : "hover:scale-110"}`}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              <div
                className={`relative p-2 rounded-full ${
                  rep.estado === "en_ruta"
                    ? "bg-green-500 gps-pulse"
                    : rep.estado === "online"
                    ? "bg-blue-500"
                    : "bg-gray-500"
                }`}
              >
                <Truck className="h-4 w-4 text-white" />
              </div>

              {/* Tooltip al seleccionar */}
              {isSelected && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-card border border-border rounded-lg shadow-xl p-3 min-w-[180px] text-left animate-slide-up">
                  <p className="font-medium text-sm text-foreground">{rep.nombre}</p>
                  <p className="text-xs text-muted-foreground mt-1">{rep.vehiculo}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        rep.estado === "en_ruta"
                          ? "bg-green-500"
                          : rep.estado === "online"
                          ? "bg-blue-500"
                          : "bg-gray-500"
                      }`}
                    />
                    <span className="text-xs capitalize text-muted-foreground">
                      {rep.estado.replace("_", " ")}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>
                      {rep.ubicacion.lat.toFixed(4)}, {rep.ubicacion.lng.toFixed(4)}
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}

        {/* Punto central (oficina) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-primary/20 p-3 rounded-full border-2 border-primary">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-muted-foreground whitespace-nowrap">
            Central LogiExpress
          </span>
        </div>
      </div>

      {/* Leyenda */}
      <div className="p-3 border-t border-border bg-secondary/30 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">En Ruta</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-muted-foreground">Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gray-500" />
          <span className="text-muted-foreground">Desconectado</span>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <MapPin className="h-3 w-3 text-primary" />
          <span className="text-muted-foreground">Oficina Central</span>
        </div>
      </div>
    </div>
  );
}
