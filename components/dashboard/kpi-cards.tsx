"use client";

import { Package, Truck, Users, Clock, TrendingUp, Activity } from "lucide-react";
import type { KPIData } from "@/lib/mock-data";

interface KPICardsProps {
  data: KPIData;
}

export function KPICards({ data }: KPICardsProps) {
  const kpis = [
    {
      title: "Pedidos Activos",
      value: data.pedidosActivos,
      icon: Package,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
    },
    {
      title: "Entregas Realizadas",
      value: data.entregasRealizadas,
      icon: Truck,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      title: "Repartidores Conectados",
      value: data.repartidoresConectados,
      icon: Users,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
    },
    {
      title: "Tiempo Promedio",
      value: `${data.tiempoPromedioEntrega} min`,
      icon: Clock,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
    },
    {
      title: "Eficiencia de Rutas",
      value: `${data.eficienciaRutas}%`,
      icon: TrendingUp,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
    },
    {
      title: "Estado del Sistema",
      value: "Operativo",
      icon: Activity,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      pulse: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpis.map((kpi, index) => (
        <div
          key={kpi.title}
          className={`animate-slide-up bg-card border ${kpi.borderColor} rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5`}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`${kpi.bgColor} ${kpi.color} p-2 rounded-lg`}>
              <kpi.icon className="h-5 w-5" />
            </div>
            {kpi.pulse && (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
            {kpi.title}
          </p>
          <p className={`text-2xl font-bold mt-1 ${kpi.color}`}>{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}
