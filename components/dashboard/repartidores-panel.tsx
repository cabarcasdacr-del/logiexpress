"use client";

import { User, Bike, CheckCircle, XCircle, Navigation, Plus, Edit2, Trash2 } from "lucide-react";
import type { Repartidor } from "@/lib/mock-data";

interface RepartidoresPanelProps {
  repartidores: Repartidor[];
  onCreateRepartidor: () => void;
  onEditRepartidor: (repartidor: Repartidor) => void;
  onDeleteRepartidor: (repartidor: Repartidor) => void;
}

export function RepartidoresPanel({ 
  repartidores, 
  onCreateRepartidor, 
  onEditRepartidor, 
  onDeleteRepartidor 
}: RepartidoresPanelProps) {
  const getEstadoStyles = (estado: Repartidor["estado"]) => {
    switch (estado) {
      case "online":
        return {
          bg: "bg-blue-500/10",
          text: "text-blue-400",
          border: "border-blue-500/20",
          dot: "bg-blue-500",
          label: "Disponible",
        };
      case "en_ruta":
        return {
          bg: "bg-green-500/10",
          text: "text-green-400",
          border: "border-green-500/20",
          dot: "bg-green-500",
          label: "En Ruta",
        };
      case "offline":
        return {
          bg: "bg-gray-500/10",
          text: "text-gray-400",
          border: "border-gray-500/20",
          dot: "bg-gray-500",
          label: "Desconectado",
        };
    }
  };

  const calcularPorcentaje = (completadas: number, totales: number) => {
    if (totales === 0) return 0;
    return Math.round((completadas / totales) * 100);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Panel de Repartidores</h2>
            <p className="text-xs text-muted-foreground">
              {repartidores.filter((r) => r.estado !== "offline").length} de {repartidores.length}{" "}
              conectados
            </p>
          </div>
        </div>
        <button
          onClick={onCreateRepartidor}
          className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Nuevo
        </button>
      </div>

      {/* Lista de repartidores */}
      <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
        {repartidores.map((repartidor, index) => {
          const estilos = getEstadoStyles(repartidor.estado);
          const porcentaje = calcularPorcentaje(
            repartidor.entregasCompletadas,
            repartidor.entregas
          );

          return (
            <div
              key={repartidor.id}
              className="p-4 hover:bg-secondary/30 transition-colors animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-full ${estilos.bg} ${estilos.border} border flex items-center justify-center flex-shrink-0`}
                >
                  <User className={`h-5 w-5 ${estilos.text}`} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-medium text-sm text-foreground truncate">
                      {repartidor.nombre}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${estilos.dot}`} />
                        <span className={`text-xs font-medium ${estilos.text}`}>
                          {estilos.label}
                        </span>
                      </div>
                      {/* Acciones */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onEditRepartidor(repartidor)}
                          className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                          title="Editar repartidor"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteRepartidor(repartidor)}
                          className="p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Eliminar repartidor"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Vehículo */}
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                    <Bike className="h-3 w-3" />
                    <span>{repartidor.vehiculo}</span>
                  </div>

                  {/* Estadísticas */}
                  <div className="mt-3 space-y-2">
                    {/* Barra de progreso */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Entregas completadas</span>
                      <span className="font-medium text-foreground">
                        {repartidor.entregasCompletadas}/{repartidor.entregas}
                      </span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${porcentaje}%` }}
                      />
                    </div>

                    {/* Métricas */}
                    <div className="flex items-center gap-4 pt-1">
                      <div className="flex items-center gap-1 text-xs">
                        <CheckCircle className="h-3 w-3 text-green-400" />
                        <span className="text-muted-foreground">{porcentaje}% efectividad</span>
                      </div>
                      {repartidor.estado === "en_ruta" && (
                        <div className="flex items-center gap-1 text-xs">
                          <Navigation className="h-3 w-3 text-blue-400" />
                          <span className="text-muted-foreground">En movimiento</span>
                        </div>
                      )}
                      {repartidor.estado === "offline" && (
                        <div className="flex items-center gap-1 text-xs">
                          <XCircle className="h-3 w-3 text-gray-400" />
                          <span className="text-muted-foreground">Sin conexión</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer con resumen */}
      <div className="p-3 border-t border-border bg-secondary/30">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Total entregas hoy:{" "}
            <span className="font-medium text-foreground">
              {repartidores.reduce((acc, r) => acc + r.entregasCompletadas, 0)}
            </span>
          </span>
          <span>
            Promedio:{" "}
            <span className="font-medium text-foreground">
              {repartidores.length > 0 
                ? Math.round(
                    repartidores.reduce((acc, r) => acc + r.entregasCompletadas, 0) /
                      repartidores.length
                  )
                : 0}{" "}
              por repartidor
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
