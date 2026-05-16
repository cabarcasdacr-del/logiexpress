"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PedidosTable } from "@/components/dashboard/pedidos-table";
import { PedidoModal } from "@/components/modals/pedido-modal";
import { ConfirmModal } from "@/components/modals/confirm-modal";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { pedidosIniciales, repartidoresIniciales, type Pedido, type Repartidor } from "@/lib/mock-data";
import { Package } from "lucide-react";

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState(pedidosIniciales);
  const [repartidores] = useState<Repartidor[]>(repartidoresIniciales);

  // Estados para modales
  const [showPedidoModal, setShowPedidoModal] = useState(false);
  const [pedidoToEdit, setPedidoToEdit] = useState<Pedido | null>(null);
  const [pedidoToDelete, setPedidoToDelete] = useState<Pedido | null>(null);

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
      setPedidos((prev) =>
        prev.map((p) => (p.id === pedidoData.id ? pedidoData : p))
      );
    } else {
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
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Gestión de Pedidos</h1>
                  <p className="text-sm text-muted-foreground">
                    Administra y supervisa todos los pedidos del sistema
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Pendientes", value: pedidos.filter((p) => p.estado === "pendiente").length, color: "text-yellow-400" },
                { label: "En Camino", value: pedidos.filter((p) => p.estado === "en_camino").length, color: "text-blue-400" },
                { label: "Entregados", value: pedidos.filter((p) => p.estado === "entregado").length, color: "text-green-400" },
                { label: "Cancelados", value: pedidos.filter((p) => p.estado === "cancelado").length, color: "text-red-400" },
              ].map((stat) => (
                <div key={stat.label} className="bg-card border border-border rounded-xl p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Table */}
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

        <ConfirmModal
          isOpen={!!pedidoToDelete}
          onClose={() => setPedidoToDelete(null)}
          onConfirm={confirmDeletePedido}
          title="Eliminar Pedido"
          message={`¿Está seguro que desea eliminar el pedido ${pedidoToDelete?.id}? Esta acción no se puede deshacer.`}
          confirmText="Eliminar"
        />
      </div>
    </ProtectedRoute>
  );
}
