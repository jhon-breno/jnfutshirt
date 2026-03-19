"use client";

import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

// Mock data
const stats = [
  {
    title: "Faturamento",
    value: 45890.5,
    change: 12.5,
    icon: DollarSign,
    format: "currency",
  },
  {
    title: "Pedidos",
    value: 156,
    change: 8.2,
    icon: ShoppingCart,
    format: "number",
  },
  {
    title: "Produtos",
    value: 89,
    change: 3,
    icon: Package,
    format: "number",
  },
  {
    title: "Clientes",
    value: 1247,
    change: 15.3,
    icon: Users,
    format: "number",
  },
];

const recentOrders = [
  {
    id: "JN12345678",
    customer: "João Silva",
    total: 299.9,
    status: "pendente",
    date: "2026-03-20",
  },
  {
    id: "JN12345679",
    customer: "Maria Santos",
    total: 189.9,
    status: "enviado",
    date: "2026-03-20",
  },
  {
    id: "JN12345680",
    customer: "Pedro Costa",
    total: 359.8,
    status: "preparando",
    date: "2026-03-19",
  },
  {
    id: "JN12345681",
    customer: "Ana Oliveira",
    total: 149.9,
    status: "entregue",
    date: "2026-03-19",
  },
  {
    id: "JN12345682",
    customer: "Lucas Souza",
    total: 279.9,
    status: "confirmado",
    date: "2026-03-18",
  },
];

const topProducts = [
  { name: "Camisa Brasil 26/27 - Torcedor", sales: 45, revenue: 8545.5 },
  { name: "Camisa Flamengo 26/27 - Home", sales: 38, revenue: 5699.62 },
  { name: "Camisa Real Madrid 26/27", sales: 32, revenue: 6078.08 },
  { name: "Camisa Barcelona 26/27", sales: 28, revenue: 5037.2 },
  { name: "Camisa Argentina 26/27", sales: 25, revenue: 4497.5 },
];

const statusColors: Record<string, string> = {
  pendente: "bg-yellow-100 text-yellow-700",
  confirmado: "bg-blue-100 text-blue-700",
  preparando: "bg-purple-100 text-purple-700",
  enviado: "bg-indigo-100 text-indigo-700",
  entregue: "bg-green-100 text-green-700",
  cancelado: "bg-red-100 text-red-700",
};

const statusLabels: Record<string, string> = {
  pendente: "Pendente",
  confirmado: "Confirmado",
  preparando: "Preparando",
  enviado: "Enviado",
  entregue: "Entregue",
  cancelado: "Cancelado",
};

export default function AdminDashboard() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do seu negócio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${stat.change >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {stat.change >= 0 ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  <span>{Math.abs(stat.change)}%</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">
                  {stat.format === "currency"
                    ? formatCurrency(stat.value)
                    : stat.value.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pedidos Recentes</CardTitle>
            <Link
              href="/admin/pedidos"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Ver todos
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">
                        #{order.id}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(order.total)}</p>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status]}`}
                    >
                      {statusLabels[order.status]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Produtos Mais Vendidos</CardTitle>
            <Link
              href="/admin/produtos"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Ver todos
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {index + 1}
                    </div>
                    <div className="max-w-[200px]">
                      <p className="font-medium line-clamp-1">{product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {product.sales} vendas
                      </p>
                    </div>
                  </div>
                  <p className="font-medium">
                    {formatCurrency(product.revenue)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/admin/produtos/novo"
                className={buttonVariants({
                  className: "h-auto py-4 flex-col gap-2",
                })}
              >
                <Package className="h-6 w-6" />
                <span>Novo Produto</span>
              </Link>
              <Link
                href="/admin/categorias"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-auto py-4 flex-col gap-2",
                })}
              >
                <Eye className="h-6 w-6" />
                <span>Categorias</span>
              </Link>
              <Link
                href="/admin/banners"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-auto py-4 flex-col gap-2",
                })}
              >
                <Eye className="h-6 w-6" />
                <span>Banners</span>
              </Link>
              <Link
                href="/admin/pedidos?status=pendente"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-auto py-4 flex-col gap-2",
                })}
              >
                <ShoppingCart className="h-6 w-6" />
                <span>Pendentes</span>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Alertas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                  <Package className="h-4 w-4 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-yellow-800">Estoque baixo</p>
                  <p className="text-sm text-yellow-700">
                    3 produtos com estoque abaixo do mínimo
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <ShoppingCart className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-red-800">Pedidos pendentes</p>
                  <p className="text-sm text-red-700">
                    5 pedidos aguardando processamento
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-blue-800">Novos clientes</p>
                  <p className="text-sm text-blue-700">
                    12 novos cadastros hoje
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
