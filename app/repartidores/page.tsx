"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { RepartidoresPanel } from "@/components/dashboard/repartidores-panel";
import { RepartidorModal } from "@/components/modals/repartidor-modal";
import { ConfirmModal } from "@/components/modals/confirm-modal";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { repartidoresIniciales, type Repartidor } from "@/lib/mock-data";
import { Users, UserCheck, UserX } from "lucide-react";

export default function RepartidoresPage() {
  const [repartidores, setRepartidores] = useState(repartidoresIniciales);

  // Estados para modales
  const [showRepartidorModal, setShowRepartidorModal] = useState(false);
  const [repartidorToEdit, setRepartidorToEdit] = useState<Repartidor | null>(null);
  const [repartidorToDelete, setRepartidorToDelete] = useState<Repartidor | null>(null);

  const stats = {
    total: repartidores.length,
    online: repartidores.filter((r) => r.estado === "online").length,
    enRuta: repartidores.filter((r) => r.estado === "en_ruta").length,
    offline: repartidores.filter((r) => r.estado === "offline").length,
  };

  const handleCreateRepartidor = useCallback(() => {
    setRepartidorToEdit(null);
    setShowRepartidorModal(true);
  }, []);

  const handleEditRepartidor = useCallback((repartidor: Repartidor) => {
    setRepartidorToEdit(repartidor);
    setShowRepartidorModal(true);
  }, []);

  const handleSaveRepartidor = (repartidorData: Omit<Repartidor, "id"> | Repartidor) => {
    if ("id" in repartidorData) {
      setRepartidores((prev) =>
        prev.map((r) => (r.id === repartidorData.id ? repartidorData : r))
      );
    } else {
      const newId = `REP-${String(repartidores.length + 1).padStart(3, "0")}`;
      setRepartidores((prev) => [...prev, { ...repartidorData, id: newId }]);
    }
  };

  const handleDeleteRepartidor = useCallback((repartidor: Repartidor) => {
    setRepartidorToDelete(repartidor);
  }, []);

  const confirmDeleteRepartidor = () => {
    if (repartidorToDelete) {
      setRepartidores((prev) => prev.filter((r) => r.id !== repartidorToDelete.id));
    }
  };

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
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Panel de Repartidores</h1>
                  <p className="text-sm text-muted-foreground">
                    Gestiona el equipo de repartidores y su disponibilidad
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Total</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <UserCheck className="h-4 w-4 text-blue-400" />
                  <span className="text-xs text-muted-foreground">Disponibles</span>
                </div>
                <p className="text-2xl font-bold text-blue-400">{stats.online}</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-green-400" />
                  <span className="text-xs text-muted-foreground">En Ruta</span>
                </div>
                <p className="text-2xl font-bold text-green-400">{stats.enRuta}</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <UserX className="h-4 w-4 text-gray-400" />
                  <span className="text-xs text-muted-foreground">Desconectados</span>
                </div>
                <p className="text-2xl font-bold text-gray-400">{stats.offline}</p>
              </div>
            </div>

            {/* Panel */}
            <RepartidoresPanel 
              repartidores={repartidores}
              onCreateRepartidor={handleCreateRepartidor}
              onEditRepartidor={handleEditRepartidor}
              onDeleteRepartidor={handleDeleteRepartidor}
            />
          </main>
        </div>

        {/* Modales */}
        <RepartidorModal
          isOpen={showRepartidorModal}
          onClose={() => setShowRepartidorModal(false)}
          onSave={handleSaveRepartidor}
          repartidor={repartidorToEdit}
        />

        <ConfirmModal
          isOpen={!!repartidorToDelete}
          onClose={() => setRepartidorToDelete(null)}
          onConfirm={confirmDeleteRepartidor}
          title="Eliminar Repartidor"
          message={`¿Está seguro que desea eliminar a ${repartidorToDelete?.nombre}? Esta acción no se puede deshacer.`}
          confirmText="Eliminar"
        />
      </div>
    </ProtectedRoute>
  );
}
