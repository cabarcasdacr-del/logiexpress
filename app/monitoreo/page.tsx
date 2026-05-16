"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { GPSMap } from "@/components/dashboard/gps-map";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { repartidoresIniciales } from "@/lib/mock-data";
import { MapPin, Satellite, Signal, Wifi } from "lucide-react";

export default function MonitoreoPage() {
  const repartidoresActivos = repartidoresIniciales.filter((r) => r.estado !== "offline");

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Monitoreo GPS</h1>
                <p className="text-sm text-muted-foreground">
                  Seguimiento en tiempo real de la flota de repartidores
                </p>
              </div>
            </div>
          </div>

          {/* GPS Status cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Satellite className="h-4 w-4 text-green-400" />
                <span className="text-xs text-muted-foreground">Señal GPS</span>
              </div>
              <p className="text-lg font-bold text-green-400">Excelente</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Signal className="h-4 w-4 text-blue-400" />
                <span className="text-xs text-muted-foreground">Dispositivos</span>
              </div>
              <p className="text-lg font-bold text-foreground">{repartidoresActivos.length} activos</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Wifi className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Conexión</span>
              </div>
              <p className="text-lg font-bold text-primary">En línea</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-yellow-400" />
                <span className="text-xs text-muted-foreground">Zona</span>
              </div>
              <p className="text-lg font-bold text-foreground">Cartagena</p>
            </div>
          </div>

          {/* Full width map */}
          <GPSMap repartidores={repartidoresIniciales} />

          {/* Quick stats */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-medium text-foreground mb-3">Resumen de Ubicaciones</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {repartidoresActivos.map((rep) => (
                <div key={rep.id} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                  <div className={`w-3 h-3 rounded-full ${rep.estado === "en_ruta" ? "bg-green-500 gps-pulse" : "bg-blue-500"}`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{rep.nombre}</p>
                    <p className="text-xs text-muted-foreground">
                      {rep.ubicacion.lat.toFixed(4)}, {rep.ubicacion.lng.toFixed(4)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
    </ProtectedRoute>
  );
}
