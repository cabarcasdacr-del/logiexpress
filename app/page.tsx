"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { PedidosTable } from "@/components/dashboard/pedidos-table";
import { GPSMap } from "@/components/dashboard/gps-map";
import { RepartidoresPanel } from "@/components/dashboard/repartidores-panel";
import { PedidoModal } from "@/components/modals/pedido-modal";
import { RepartidorModal } from "@/components/modals/repartidor-modal";
import { ConfirmModal } from "@/components/modals/confirm-modal";
import { ProtectedRoute } from "@/components/auth/protected-route";
import {
  pedidosIniciales,
  repartidoresIniciales,
  calcularKPIs,
  type Pedido,
  type Repartidor,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const [pedidos, setPedidos] = useState(pedidosIniciales);
  const [repartidores, setRepartidores] = useState(repartidoresIniciales);

  // Estados para modales de pedidos
  const [showPedidoModal, setShowPedidoModal] = useState(false);
  const [pedidoToEdit, setPedidoToEdit] = useState<Pedido | null>(null);
  const [pedidoToDelete, setPedidoToDelete] = useState<Pedido | null>(null);

  // Estados para modales de repartidores
  const [showRepartidorModal, setShowRepartidorModal] = useState(false);
  const [repartidorToEdit, setRepartidorToEdit] = useState<Repartidor | null>(null);
  const [repartidorToDelete, setRepartidorToDelete] = useState<Repartidor | null>(null);

  // Calcular KPIs basados en el estado actual
  const kpiData = calcularKPIs(pedidos, repartidores);

  // ===== CRUD Pedidos =====
  const handleUpdateEstado = useCallback((id: string, nuevoEstado: Pedido["estado"]) => {
    setPedidos((prev) =>
      prev.map((pedido) =>
        pedido.id === id ? { ...pedido, estado: nuevoEstado } : pedido
      )
    );
  }, []);

  const handleCreatePedido = () => {
    setPedidoToEdit(null);
    setShowPedidoModal(true);
  };

  const handleEditPedido = (pedido: Pedido) => {
    setPedidoToEdit(pedido);
    setShowPedidoModal(true);
  };

  const handleSavePedido = (pedidoData: Omit<Pedido, "id"> | Pedido) => {
    if ("id" in pedidoData) {
      // Editar existente
      setPedidos((prev) =>
        prev.map((p) => (p.id === pedidoData.id ? pedidoData : p))
      );
    } else {
      // Crear nuevo
      const newId = `PED-${String(pedidos.length + 1).padStart(3, "0")}`;
      setPedidos((prev) => [...prev, { ...pedidoData, id: newId }]);
    }
  };

  const handleDeletePedido = (pedido: Pedido) => {
    setPedidoToDelete(pedido);
  };

  const confirmDeletePedido = () => {
    if (pedidoToDelete) {
      setPedidos((prev) => prev.filter((p) => p.id !== pedidoToDelete.id));
    }
  };

  // ===== CRUD Repartidores =====
  const handleCreateRepartidor = () => {
    setRepartidorToEdit(null);
    setShowRepartidorModal(true);
  };

  const handleEditRepartidor = (repartidor: Repartidor) => {
    setRepartidorToEdit(repartidor);
    setShowRepartidorModal(true);
  };

  const handleSaveRepartidor = (repartidorData: Omit<Repartidor, "id"> | Repartidor) => {
    if ("id" in repartidorData) {
      // Editar existente
      setRepartidores((prev) =>
        prev.map((r) => (r.id === repartidorData.id ? repartidorData : r))
      );
    } else {
      // Crear nuevo
      const newId = `REP-${String(repartidores.length + 1).padStart(3, "0")}`;
      setRepartidores((prev) => [...prev, { ...repartidorData, id: newId }]);
    }
  };

  const handleDeleteRepartidor = (repartidor: Repartidor) => {
    setRepartidorToDelete(repartidor);
  };

  const confirmDeleteRepartidor = () => {
    if (repartidorToDelete) {
      setRepartidores((prev) => prev.filter((r) => r.id !== repartidorToDelete.id));
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="lg:ml-64">
          {/* Header */}
          <Header />

          {/* Page content */}
          <main className="p-4 lg:p-6 space-y-6">
            {/* Page title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Dashboard Principal</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Sistema de Optimización de Rutas - LogiExpress Caribe
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Sistema operativo
              </div>
            </div>

            {/* KPI Cards */}
            <KPICards data={kpiData} />

            {/* Main grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* GPS Map - takes 2 columns */}
              <div className="xl:col-span-2">
                <GPSMap repartidores={repartidores} />
              </div>

              {/* Repartidores Panel */}
              <div className="xl:col-span-1">
                <RepartidoresPanel 
                  repartidores={repartidores}
                  onCreateRepartidor={handleCreateRepartidor}
                  onEditRepartidor={handleEditRepartidor}
                  onDeleteRepartidor={handleDeleteRepartidor}
                />
              </div>
            </div>

            {/* Pedidos Table */}
            <PedidosTable 
              pedidos={pedidos} 
              repartidores={repartidores}
              onUpdateEstado={handleUpdateEstado}
              onCreatePedido={handleCreatePedido}
              onEditPedido={handleEditPedido}
              onDeletePedido={handleDeletePedido}
            />
          </main>
        </div>

        {/* Modales */}
        <PedidoModal
          isOpen={showPedidoModal}
          onClose={() => setShowPedidoModal(false)}
          onSave={handleSavePedido}
          pedido={pedidoToEdit}
          repartidores={repartidores}
        />

        <RepartidorModal
          isOpen={showRepartidorModal}
          onClose={() => setShowRepartidorModal(false)}
          onSave={handleSaveRepartidor}
          repartidor={repartidorToEdit}
        />

        <ConfirmModal
          isOpen={!!pedidoToDelete}
          onClose={() => setPedidoToDelete(null)}
          onConfirm={confirmDeletePedido}
          title="Eliminar Pedido"
          message={`¿Está seguro que desea eliminar el pedido ${pedidoToDelete?.id}? Esta acción no se puede deshacer.`}
          confirmText="Eliminar"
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
