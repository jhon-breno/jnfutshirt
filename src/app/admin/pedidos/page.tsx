"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Eye,
  Truck,
  Package,
  MoreHorizontal,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

// Mock orders data
const mockOrders = [
  {
    id: "JN12345678",
    customer: {
      name: "João Silva",
      email: "joao@email.com",
      phone: "(85) 99999-9999",
    },
    date: "2026-03-20 14:30",
    status: "pendente",
    paymentMethod: "pix",
    total: 299.9,
    items: 2,
    trackingCode: null,
  },
  {
    id: "JN12345679",
    customer: {
      name: "Maria Santos",
      email: "maria@email.com",
      phone: "(85) 98888-8888",
    },
    date: "2026-03-20 10:15",
    status: "confirmado",
    paymentMethod: "cartao",
    total: 189.9,
    items: 1,
    trackingCode: null,
  },
  {
    id: "JN12345680",
    customer: {
      name: "Pedro Costa",
      email: "pedro@email.com",
      phone: "(85) 97777-7777",
    },
    date: "2026-03-19 18:45",
    status: "preparando",
    paymentMethod: "cartao",
    total: 359.8,
    items: 2,
    trackingCode: null,
  },
  {
    id: "JN12345681",
    customer: {
      name: "Ana Oliveira",
      email: "ana@email.com",
      phone: "(85) 96666-6666",
    },
    date: "2026-03-19 15:20",
    status: "enviado",
    paymentMethod: "pix",
    total: 149.9,
    items: 1,
    trackingCode: "BR123456789BR",
  },
  {
    id: "JN12345682",
    customer: {
      name: "Lucas Souza",
      email: "lucas@email.com",
      phone: "(85) 95555-5555",
    },
    date: "2026-03-18 09:00",
    status: "entregue",
    paymentMethod: "boleto",
    total: 279.9,
    items: 1,
    trackingCode: "BR987654321BR",
  },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(mockOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isTrackingDialogOpen, setIsTrackingDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<
    (typeof mockOrders)[0] | null
  >(null);
  const [trackingCode, setTrackingCode] = useState("");

  const statusColors: Record<string, string> = {
    pendente: "bg-yellow-100 text-yellow-700 border-yellow-200",
    confirmado: "bg-blue-100 text-blue-700 border-blue-200",
    preparando: "bg-purple-100 text-purple-700 border-purple-200",
    enviado: "bg-indigo-100 text-indigo-700 border-indigo-200",
    entregue: "bg-green-100 text-green-700 border-green-200",
    cancelado: "bg-red-100 text-red-700 border-red-200",
  };

  const statusLabels: Record<string, string> = {
    pendente: "Pendente",
    confirmado: "Confirmado",
    preparando: "Preparando",
    enviado: "Enviado",
    entregue: "Entregue",
    cancelado: "Cancelado",
  };

  const paymentLabels: Record<string, string> = {
    pix: "PIX",
    cartao: "Cartão",
    boleto: "Boleto",
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
    );
    toast.success(`Status atualizado para: ${statusLabels[newStatus]}`);
  };

  const handleAddTracking = () => {
    if (!trackingCode || !selectedOrder) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrder.id
          ? { ...o, trackingCode, status: "enviado" }
          : o,
      ),
    );
    toast.success("Código de rastreio adicionado!");
    setIsTrackingDialogOpen(false);
    setTrackingCode("");
  };

  const openTrackingDialog = (order: (typeof mockOrders)[0]) => {
    setSelectedOrder(order);
    setTrackingCode(order.trackingCode || "");
    setIsTrackingDialogOpen(true);
  };

  const statusCounts = {
    pendente: orders.filter((o) => o.status === "pendente").length,
    preparando: orders.filter((o) => o.status === "preparando").length,
    enviado: orders.filter((o) => o.status === "enviado").length,
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold">Pedidos</h1>
        <p className="text-muted-foreground">
          {orders.length} pedidos no total
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-yellow-700">
              {statusCounts.pendente}
            </p>
            <p className="text-sm text-yellow-600">Pendentes</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-purple-700">
              {statusCounts.preparando}
            </p>
            <p className="text-sm text-purple-600">Preparando</p>
          </CardContent>
        </Card>
        <Card className="bg-indigo-50 border-indigo-200">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-indigo-700">
              {statusCounts.enviado}
            </p>
            <p className="text-sm text-indigo-600">Enviados</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por número, cliente ou email..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v || "all")}
            >
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="pendente">Pendente</SelectItem>
                <SelectItem value="confirmado">Confirmado</SelectItem>
                <SelectItem value="preparando">Preparando</SelectItem>
                <SelectItem value="enviado">Enviado</SelectItem>
                <SelectItem value="entregue">Entregue</SelectItem>
                <SelectItem value="cancelado">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-medium">Pedido</th>
                  <th className="text-left p-4 font-medium hidden md:table-cell">
                    Cliente
                  </th>
                  <th className="text-left p-4 font-medium hidden sm:table-cell">
                    Data
                  </th>
                  <th className="text-left p-4 font-medium">Total</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-right p-4 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-muted/30">
                    <td className="p-4">
                      <div>
                        <p className="font-medium">#{order.id}</p>
                        <p className="text-sm text-muted-foreground md:hidden">
                          {order.customer.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.items} {order.items === 1 ? "item" : "itens"}
                        </p>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <div>
                        <p className="font-medium">{order.customer.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.customer.email}
                        </p>
                      </div>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <span className="text-muted-foreground">
                        {order.date}
                      </span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium">
                          {formatCurrency(order.total)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {paymentLabels[order.paymentMethod]}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant="secondary"
                        className={`border ${statusColors[order.status]}`}
                      >
                        {statusLabels[order.status]}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Link
                              href={`/admin/pedidos/${order.id}`}
                              className="flex items-center w-full"
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Ver Detalhes
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => openTrackingDialog(order)}
                          >
                            <Truck className="h-4 w-4 mr-2" />
                            {order.trackingCode
                              ? "Editar Rastreio"
                              : "Adicionar Rastreio"}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() =>
                              updateOrderStatus(order.id, "confirmado")
                            }
                            disabled={order.status !== "pendente"}
                          >
                            Confirmar Pedido
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              updateOrderStatus(order.id, "preparando")
                            }
                            disabled={order.status !== "confirmado"}
                          >
                            Iniciar Preparação
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              updateOrderStatus(order.id, "enviado")
                            }
                            disabled={order.status !== "preparando"}
                          >
                            Marcar como Enviado
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              updateOrderStatus(order.id, "entregue")
                            }
                            disabled={order.status !== "enviado"}
                          >
                            Marcar como Entregue
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() =>
                              updateOrderStatus(order.id, "cancelado")
                            }
                            disabled={[
                              "entregue",
                              "enviado",
                              "cancelado",
                            ].includes(order.status)}
                          >
                            Cancelar Pedido
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className="p-12 text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhum pedido encontrado
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tracking Dialog */}
      <Dialog
        open={isTrackingDialogOpen}
        onOpenChange={setIsTrackingDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Código de Rastreio</DialogTitle>
            <DialogDescription>
              Adicione o código de rastreio para o pedido #{selectedOrder?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="tracking">Código de Rastreio</Label>
              <Input
                id="tracking"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Ex: BR123456789BR"
              />
            </div>
            <Button onClick={handleAddTracking} className="w-full">
              Salvar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
