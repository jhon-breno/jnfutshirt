"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Search,
  Filter,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/format";

// Mock orders data
const mockOrders = [
  {
    id: "JN12345678",
    date: "2026-03-15",
    status: "entregue",
    total: 299.9,
    items: [
      {
        id: "1",
        name: "Camisa Brasil 26/27 - Torcedor",
        size: "M",
        quantity: 1,
        price: 189.9,
        image:
          "https://images.unsplash.com/photo-1551854838-212c50b4c184?w=200",
      },
      {
        id: "2",
        name: "Camisa Flamengo 26/27 - I",
        size: "G",
        quantity: 1,
        price: 109.9,
        image:
          "https://images.unsplash.com/photo-1577212017308-80329d267394?w=200",
      },
    ],
    trackingCode: "BR123456789BR",
  },
  {
    id: "JN12345679",
    date: "2026-03-20",
    status: "enviado",
    total: 189.9,
    items: [
      {
        id: "3",
        name: "Camisa Real Madrid 26/27 - Home",
        size: "M",
        quantity: 1,
        price: 189.9,
        image:
          "https://images.unsplash.com/photo-1552667466-07770ae110d0?w=200",
      },
    ],
    trackingCode: "BR987654321BR",
  },
  {
    id: "JN12345680",
    date: "2026-03-22",
    status: "preparando",
    total: 359.8,
    items: [
      {
        id: "4",
        name: "Camisa Barcelona 26/27",
        size: "P",
        quantity: 2,
        price: 179.9,
        image:
          "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=200",
      },
    ],
    trackingCode: null,
  },
  {
    id: "JN12345681",
    date: "2026-03-10",
    status: "cancelado",
    total: 149.9,
    items: [
      {
        id: "5",
        name: "Camisa Corinthians 26/27",
        size: "GG",
        quantity: 1,
        price: 149.9,
        image:
          "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200",
      },
    ],
    trackingCode: null,
  },
];

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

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
    preparando: "Em preparação",
    enviado: "Enviado",
    entregue: "Entregue",
    cancelado: "Cancelado",
  };

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/minha-conta"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Meus Pedidos</h1>
          <p className="text-muted-foreground">
            {mockOrders.length} pedidos realizados
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por número do pedido ou produto..."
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
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pendente">Pendente</SelectItem>
            <SelectItem value="confirmado">Confirmado</SelectItem>
            <SelectItem value="preparando">Em preparação</SelectItem>
            <SelectItem value="enviado">Enviado</SelectItem>
            <SelectItem value="entregue">Entregue</SelectItem>
            <SelectItem value="cancelado">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-0">
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b bg-muted/30">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-semibold">Pedido #{order.id}</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(order.date).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium border ${statusColors[order.status]}`}
                    >
                      {statusLabels[order.status]}
                    </span>
                  </div>
                  <p className="font-semibold text-lg mt-2 sm:mt-0">
                    {formatCurrency(order.total)}
                  </p>
                </div>

                {/* Order Items */}
                <div className="p-4 space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Tamanho: {item.size} • Qtd: {item.quantity}
                        </p>
                        <p className="font-medium mt-1">
                          {formatCurrency(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-t bg-muted/30">
                  {order.trackingCode ? (
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Código de rastreio
                      </p>
                      <p className="font-mono font-medium">
                        {order.trackingCode}
                      </p>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      {order.status === "cancelado"
                        ? "Pedido cancelado"
                        : "Aguardando código de rastreio"}
                    </div>
                  )}
                  <div className="flex gap-2">
                    {order.status === "entregue" && (
                      <Button variant="outline" size="sm">
                        Comprar Novamente
                      </Button>
                    )}
                    <Link
                      href={`/minha-conta/pedidos/${order.id}`}
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      Ver Detalhes
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">
                {searchTerm || statusFilter !== "all"
                  ? "Nenhum pedido encontrado"
                  : "Você ainda não fez nenhum pedido"}
              </h2>
              <p className="text-muted-foreground mb-6">
                {searchTerm || statusFilter !== "all"
                  ? "Tente ajustar os filtros para encontrar o que procura"
                  : "Explore nossos produtos e faça seu primeiro pedido!"}
              </p>
              <Link href="/produtos" className={buttonVariants()}>
                Ver Produtos
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
