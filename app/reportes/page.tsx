"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { pedidosIniciales, repartidoresIniciales, calcularKPIs } from "@/lib/mock-data";
import { BarChart3, TrendingUp, Clock, Package, Users, Truck } from "lucide-react";

export default function ReportesPage() {
  const kpis = calcularKPIs(pedidosIniciales, repartidoresIniciales);
  
  const pedidosPorEstado = {
    pendientes: pedidosIniciales.filter((p) => p.estado === "pendiente").length,
    enCamino: pedidosIniciales.filter((p) => p.estado === "en_camino").length,
    entregados: pedidosIniciales.filter((p) => p.estado === "entregado").length,
    cancelados: pedidosIniciales.filter((p) => p.estado === "cancelado").length,
  };

  const totalPedidos = pedidosIniciales.length;
  const totalEntregas = repartidoresIniciales.reduce((acc, r) => acc + r.entregasCompletadas, 0);

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          {/* Page header */}
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Reportes y Analítica</h1>
              <p className="text-sm text-muted-foreground">
                Métricas e indicadores de rendimiento del sistema
              </p>
            </div>
          </div>

          {/* Main KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <TrendingUp className="h-5 w-5 text-green-400" />
                <span className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">+12%</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Eficiencia</p>
              <p className="text-2xl font-bold text-foreground mt-1">{kpis.eficienciaRutas}%</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <Clock className="h-5 w-5 text-yellow-400" />
                <span className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">-5 min</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Tiempo Promedio</p>
              <p className="text-2xl font-bold text-foreground mt-1">{kpis.tiempoPromedioEntrega} min</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <Package className="h-5 w-5 text-blue-400" />
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Pedidos</p>
              <p className="text-2xl font-bold text-foreground mt-1">{totalPedidos}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Entregas Hoy</p>
              <p className="text-2xl font-bold text-foreground mt-1">{totalEntregas}</p>
            </div>
          </div>

          {/* Charts section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pedidos por estado */}
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-semibold text-foreground mb-4">Distribución de Pedidos</h3>
              <div className="space-y-4">
                {[
                  { label: "Pendientes", value: pedidosPorEstado.pendientes, color: "bg-yellow-500", percent: (pedidosPorEstado.pendientes / totalPedidos) * 100 },
                  { label: "En Camino", value: pedidosPorEstado.enCamino, color: "bg-blue-500", percent: (pedidosPorEstado.enCamino / totalPedidos) * 100 },
                  { label: "Entregados", value: pedidosPorEstado.entregados, color: "bg-green-500", percent: (pedidosPorEstado.entregados / totalPedidos) * 100 },
                  { label: "Cancelados", value: pedidosPorEstado.cancelados, color: "bg-red-500", percent: (pedidosPorEstado.cancelados / totalPedidos) * 100 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className="text-sm font-medium text-foreground">{item.value}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full transition-all duration-500`} style={{ width: `${item.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rendimiento de repartidores */}
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-semibold text-foreground mb-4">Rendimiento de Repartidores</h3>
              <div className="space-y-3">
                {repartidoresIniciales
                  .sort((a, b) => b.entregasCompletadas - a.entregasCompletadas)
                  .map((rep, index) => {
                    const porcentaje = rep.entregas > 0 ? (rep.entregasCompletadas / rep.entregas) * 100 : 0;
                    return (
                      <div key={rep.id} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-medium text-foreground">
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-foreground truncate">{rep.nombre}</span>
                            <span className="text-xs text-muted-foreground">{rep.entregasCompletadas} entregas</span>
                          </div>
                          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${porcentaje}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Summary table */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-semibold text-foreground mb-4">Resumen Operativo</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Repartidores Activos</p>
                <p className="text-lg font-bold text-foreground">{kpis.repartidoresConectados}</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Pedidos Activos</p>
                <p className="text-lg font-bold text-foreground">{kpis.pedidosActivos}</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Entregas Realizadas</p>
                <p className="text-lg font-bold text-foreground">{kpis.entregasRealizadas}</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Promedio por Repartidor</p>
                <p className="text-lg font-bold text-foreground">{Math.round(totalEntregas / repartidoresIniciales.length)}</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    </ProtectedRoute>
  );
}
