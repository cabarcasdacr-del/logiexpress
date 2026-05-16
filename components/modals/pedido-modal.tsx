"use client";

import { useState, useEffect } from "react";
import { X, Package, MapPin, User, AlertTriangle } from "lucide-react";
import type { Pedido, Repartidor } from "@/lib/mock-data";

interface PedidoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (pedido: Omit<Pedido, "id"> | Pedido) => void;
  pedido?: Pedido | null;
  repartidores: Repartidor[];
}

export function PedidoModal({ isOpen, onClose, onSave, pedido, repartidores }: PedidoModalProps) {
  const [formData, setFormData] = useState({
    cliente: "",
    direccion: "",
    estado: "pendiente" as Pedido["estado"],
    repartidorId: null as string | null,
    prioridad: "media" as Pedido["prioridad"],
  });

  useEffect(() => {
    if (pedido) {
      setFormData({
        cliente: pedido.cliente,
        direccion: pedido.direccion,
        estado: pedido.estado,
        repartidorId: pedido.repartidorId,
        prioridad: pedido.prioridad,
      });
    } else {
      setFormData({
        cliente: "",
        direccion: "",
        estado: "pendiente",
        repartidorId: null,
        prioridad: "media",
      });
    }
  }, [pedido, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const fechaCreacion = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    
    if (pedido) {
      onSave({ ...pedido, ...formData });
    } else {
      onSave({ ...formData, fechaCreacion });
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              {pedido ? "Editar Pedido" : "Nuevo Pedido"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Cliente */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <User className="inline h-4 w-4 mr-1" />
              Nombre del cliente
            </label>
            <input
              type="text"
              value={formData.cliente}
              onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
              required
              placeholder="Ej: María García"
              className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Dirección */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <MapPin className="inline h-4 w-4 mr-1" />
              Dirección de entrega
            </label>
            <input
              type="text"
              value={formData.direccion}
              onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
              required
              placeholder="Ej: Cra 3 #25-40, Bocagrande"
              className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Estado y Prioridad */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Estado</label>
              <select
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value as Pedido["estado"] })}
                className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_camino">En Camino</option>
                <option value="entregado">Entregado</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <AlertTriangle className="inline h-4 w-4 mr-1" />
                Prioridad
              </label>
              <select
                value={formData.prioridad}
                onChange={(e) => setFormData({ ...formData, prioridad: e.target.value as Pedido["prioridad"] })}
                className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="alta">Alta</option>
                <option value="media">Media</option>
                <option value="baja">Baja</option>
              </select>
            </div>
          </div>

          {/* Repartidor asignado */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Repartidor asignado
            </label>
            <select
              value={formData.repartidorId || ""}
              onChange={(e) => setFormData({ ...formData, repartidorId: e.target.value || null })}
              className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Sin asignar</option>
              {repartidores
                .filter((r) => r.estado !== "offline")
                .map((rep) => (
                  <option key={rep.id} value={rep.id}>
                    {rep.nombre} - {rep.vehiculo}
                  </option>
                ))}
            </select>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-secondary text-foreground font-medium rounded-xl hover:bg-secondary/80 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors"
            >
              {pedido ? "Guardar cambios" : "Crear pedido"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
