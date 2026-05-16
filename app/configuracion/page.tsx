"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Settings, Bell, Shield, Database, Globe, Moon } from "lucide-react";

export default function ConfiguracionPage() {
  const configuraciones = [
    {
      titulo: "Notificaciones",
      descripcion: "Configura las alertas y notificaciones del sistema",
      icon: Bell,
      opciones: [
        { label: "Notificar nuevos pedidos", activo: true },
        { label: "Alertas de entregas completadas", activo: true },
        { label: "Avisos de repartidores desconectados", activo: false },
      ],
    },
    {
      titulo: "Seguridad",
      descripcion: "Opciones de seguridad y acceso al sistema",
      icon: Shield,
      opciones: [
        { label: "Autenticación de dos factores", activo: false },
        { label: "Registro de actividad", activo: true },
        { label: "Bloqueo automático por inactividad", activo: true },
      ],
    },
    {
      titulo: "Base de Datos",
      descripcion: "Configuración de almacenamiento y respaldo",
      icon: Database,
      opciones: [
        { label: "Respaldo automático diario", activo: true },
        { label: "Sincronización en tiempo real", activo: true },
        { label: "Modo offline", activo: false },
      ],
    },
    {
      titulo: "Regionalización",
      descripcion: "Idioma, zona horaria y formato de datos",
      icon: Globe,
      opciones: [
        { label: "Idioma: Español (Colombia)", activo: true },
        { label: "Zona horaria: GMT-5", activo: true },
        { label: "Formato 24 horas", activo: false },
      ],
    },
  ];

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
              <Settings className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Configuración</h1>
              <p className="text-sm text-muted-foreground">
                Ajusta las preferencias del sistema
              </p>
            </div>
          </div>

          {/* Theme toggle */}
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Tema Oscuro</p>
                  <p className="text-xs text-muted-foreground">El tema oscuro está siempre activo</p>
                </div>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-primary-foreground rounded-full" />
              </div>
            </div>
          </div>

          {/* Configuration sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {configuraciones.map((seccion) => (
              <div key={seccion.titulo} className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <seccion.icon className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold text-foreground">{seccion.titulo}</h3>
                      <p className="text-xs text-muted-foreground">{seccion.descripcion}</p>
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {seccion.opciones.map((opcion) => (
                    <div key={opcion.label} className="p-4 flex items-center justify-between">
                      <span className="text-sm text-foreground">{opcion.label}</span>
                      <button
                        className={`w-10 h-5 rounded-full relative transition-colors ${
                          opcion.activo ? "bg-primary" : "bg-secondary"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                            opcion.activo ? "right-0.5" : "left-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* API Info */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-semibold text-foreground mb-4">Información de API REST</h3>
            <div className="space-y-3 font-mono text-sm">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">GET Pedidos</p>
                <p className="text-primary">/api/pedidos</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">GET Repartidores</p>
                <p className="text-primary">/api/repartidores</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">GET GPS en Tiempo Real</p>
                <p className="text-primary">/api/gps</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">GET KPIs</p>
                <p className="text-primary">/api/kpis</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    </ProtectedRoute>
  );
}
