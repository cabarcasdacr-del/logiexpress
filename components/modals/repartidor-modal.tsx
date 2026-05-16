"use client";

import { useState, useEffect } from "react";
import { X, User, Bike, MapPin } from "lucide-react";
import type { Repartidor } from "@/lib/mock-data";

interface RepartidorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (repartidor: Omit<Repartidor, "id"> | Repartidor) => void;
  repartidor?: Repartidor | null;
}

const vehiculosDisponibles = [
  "Moto Honda CB125",
  "Moto Yamaha FZ",
  "Moto Suzuki GN125",
  "Moto AKT TT125",
  "Moto Bajaj Pulsar",
  "Moto TVS Apache",
  "Bicicleta eléctrica",
];

export function RepartidorModal({ isOpen, onClose, onSave, repartidor }: RepartidorModalProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    estado: "offline" as Repartidor["estado"],
    vehiculo: vehiculosDisponibles[0],
    entregas: 0,
    entregasCompletadas: 0,
    ubicacion: { lat: 10.4, lng: -75.51 },
  });

  useEffect(() => {
    if (repartidor) {
      setFormData({
        nombre: repartidor.nombre,
        estado: repartidor.estado,
        vehiculo: repartidor.vehiculo,
        entregas: repartidor.entregas,
        entregasCompletadas: repartidor.entregasCompletadas,
        ubicacion: repartidor.ubicacion,
      });
    } else {
      setFormData({
        nombre: "",
        estado: "offline",
        vehiculo: vehiculosDisponibles[0],
        entregas: 0,
        entregasCompletadas: 0,
        ubicacion: { 
          lat: 10.39 + Math.random() * 0.05, 
          lng: -75.55 + Math.random() * 0.08 
        },
      });
    }
  }, [repartidor, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (repartidor) {
      onSave({ ...repartidor, ...formData });
    } else {
      onSave(formData);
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
              <User className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              {repartidor ? "Editar Repartidor" : "Nuevo Repartidor"}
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
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <User className="inline h-4 w-4 mr-1" />
              Nombre completo
            </label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              required
              placeholder="Ej: Juan Pérez"
              className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Vehículo */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Bike className="inline h-4 w-4 mr-1" />
              Vehículo asignado
            </label>
            <select
              value={formData.vehiculo}
              onChange={(e) => setFormData({ ...formData, vehiculo: e.target.value })}
              className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {vehiculosDisponibles.map((vehiculo) => (
                <option key={vehiculo} value={vehiculo}>
                  {vehiculo}
                </option>
              ))}
            </select>
          </div>

          {/* Estado */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Estado actual
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "online", label: "Disponible", color: "bg-blue-500" },
                { value: "en_ruta", label: "En Ruta", color: "bg-green-500" },
                { value: "offline", label: "Desconectado", color: "bg-gray-500" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, estado: option.value as Repartidor["estado"] })}
                  className={`px-4 py-2.5 rounded-xl border transition-all ${
                    formData.estado === option.value
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  <span className={`inline-block w-2 h-2 rounded-full ${option.color} mr-2`} />
                  <span className="text-sm">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Entregas (solo para edición) */}
          {repartidor && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Total entregas
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.entregas}
                  onChange={(e) => setFormData({ ...formData, entregas: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Completadas
                </label>
                <input
                  type="number"
                  min="0"
                  max={formData.entregas}
                  value={formData.entregasCompletadas}
                  onChange={(e) => setFormData({ ...formData, entregasCompletadas: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
          )}

          {/* Ubicación simulada */}
          <div className="p-3 bg-secondary/50 rounded-xl">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Ubicación GPS: {formData.ubicacion.lat.toFixed(4)}, {formData.ubicacion.lng.toFixed(4)}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              La ubicación se actualiza automáticamente cuando el repartidor está activo.
            </p>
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
              {repartidor ? "Guardar cambios" : "Crear repartidor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
