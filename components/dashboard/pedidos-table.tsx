"use client";

import { useState } from "react";
import { Search, Filter, ChevronDown, MapPin, Clock, Plus, Edit2, Trash2, Package } from "lucide-react";
import type { Pedido, Repartidor } from "@/lib/mock-data";
import { getEstadoColor, getEstadoTexto, getPrioridadColor } from "@/lib/mock-data";

interface PedidosTableProps {
  pedidos: Pedido[];
  repartidores: Repartidor[];
  onUpdateEstado: (id: string, estado: Pedido["estado"]) => void;
  onCreatePedido: () => void;
  onEditPedido: (pedido: Pedido) => void;
  onDeletePedido: (pedido: Pedido) => void;
}

export function PedidosTable({ 
  pedidos, 
  repartidores,
  onUpdateEstado, 
  onCreatePedido, 
  onEditPedido, 
  onDeletePedido 
}: PedidosTableProps) {
  const [filtroEstado, setFiltroEstado] = useState<string>("todos");
  const [busqueda, setBusqueda] = useState("");
  const [menuAbierto, setMenuAbierto] = useState<string | null>(null);

  const pedidosFiltrados = pedidos.filter((pedido) => {
    const coincideBusqueda =
      pedido.cliente.toLowerCase().includes(busqueda.toLowerCase()) ||
      pedido.id.toLowerCase().includes(busqueda.toLowerCase()) ||
      pedido.direccion.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === "todos" || pedido.estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  const estados: { valor: string; etiqueta: string }[] = [
    { valor: "todos", etiqueta: "Todos" },
    { valor: "pendiente", etiqueta: "Pendientes" },
    { valor: "en_camino", etiqueta: "En Camino" },
    { valor: "entregado", etiqueta: "Entregados" },
    { valor: "cancelado", etiqueta: "Cancelados" },
  ];

  const opcionesEstado: Pedido["estado"][] = ["pendiente", "en_camino", "entregado", "cancelado"];

  const getRepartidorNombre = (repartidorId: string | null) => {
    if (!repartidorId) return "Sin asignar";
    const repartidor = repartidores.find(r => r.id === repartidorId);
    return repartidor?.nombre || "Sin asignar";
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Header con filtros */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Gestión de Pedidos</h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Botón nuevo pedido */}
            <button
              onClick={onCreatePedido}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Nuevo Pedido
            </button>
            {/* Búsqueda */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar pedido..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 w-full sm:w-64"
              />
            </div>
            {/* Filtro de estado */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <select
                value={filtroEstado}
                onChange={(e) => setFiltroEstado(e.target.value)}
                className="pl-10 pr-8 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {estados.map((estado) => (
                  <option key={estado.valor} value={estado.valor}>
                    {estado.etiqueta}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-secondary/50">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                ID Pedido
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Cliente
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                Dirección
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden xl:table-cell">
                Repartidor
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Estado
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                Prioridad
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                Fecha
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pedidosFiltrados.map((pedido, index) => (
              <tr
                key={pedido.id}
                className="hover:bg-secondary/30 transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <td className="px-4 py-3">
                  <span className="font-mono text-sm font-medium text-primary">{pedido.id}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-foreground">{pedido.cliente}</span>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate max-w-[200px]">{pedido.direccion}</span>
                  </div>
                </td>
                <td className="px-4 py-3 hidden xl:table-cell">
                  <span className="text-sm text-muted-foreground">
                    {getRepartidorNombre(pedido.repartidorId)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full border ${getEstadoColor(
                      pedido.estado
                    )}`}
                  >
                    {getEstadoTexto(pedido.estado)}
                  </span>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  <span
                    className={`inline-flex px-2 py-0.5 text-xs font-medium rounded ${getPrioridadColor(
                      pedido.prioridad
                    )}`}
                  >
                    {pedido.prioridad.charAt(0).toUpperCase() + pedido.prioridad.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {pedido.fechaCreacion}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    {/* Editar */}
                    <button
                      onClick={() => onEditPedido(pedido)}
                      className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                      title="Editar pedido"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    {/* Eliminar */}
                    <button
                      onClick={() => onDeletePedido(pedido)}
                      className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Eliminar pedido"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    {/* Cambiar estado */}
                    <div className="relative">
                      <button
                        onClick={() => setMenuAbierto(menuAbierto === pedido.id ? null : pedido.id)}
                        className="px-3 py-1.5 text-xs font-medium bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center gap-1"
                      >
                        Estado
                        <ChevronDown className="h-3 w-3" />
                      </button>
                      {menuAbierto === pedido.id && (
                        <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-xl z-10 min-w-[140px] py-1">
                          {opcionesEstado.map((estado) => (
                            <button
                              key={estado}
                              onClick={() => {
                                onUpdateEstado(pedido.id, estado);
                                setMenuAbierto(null);
                              }}
                              className={`w-full text-left px-3 py-2 text-xs hover:bg-secondary/50 transition-colors ${
                                pedido.estado === estado ? "text-primary font-medium" : "text-foreground"
                              }`}
                            >
                              {getEstadoTexto(estado)}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {pedidosFiltrados.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No se encontraron pedidos</p>
          </div>
        )}
      </div>

      {/* Footer con conteo */}
      <div className="px-4 py-3 border-t border-border bg-secondary/30">
        <p className="text-xs text-muted-foreground">
          Mostrando {pedidosFiltrados.length} de {pedidos.length} pedidos
        </p>
      </div>
    </div>
  );
}
