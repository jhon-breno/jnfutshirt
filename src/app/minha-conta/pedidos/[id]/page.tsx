"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Copy,
  ExternalLink,
  MessageSquare,
  RotateCcw,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

// Mock order data
const mockOrder = {
  id: "JN12345678",
  date: "2026-03-15",
  status: "enviado",
  paymentMethod: "Cartão de Crédito",
  paymentStatus: "Aprovado",
  installments: 3,
  subtotal: 279.9,
  shippingCost: 19.9,
  discount: 0,
  total: 299.9,
  items: [
    {
      id: "1",
      name: "Camisa Brasil 26/27 - Torcedor",
      size: "M",
      quantity: 1,
      price: 189.9,
      image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?w=200",
      customizations: [
        { name: "Nome", value: "NEYMAR", price: 25.0 },
        { name: "Número", value: "10", price: 15.0 },
      ],
    },
    {
      id: "2",
      name: "Camisa Flamengo 26/27 - I",
      size: "G",
      quantity: 1,
      price: 109.9,
      image:
        "https://images.unsplash.com/photo-1577212017308-80329d267394?w=200",
      customizations: [],
    },
  ],
  shipping: {
    address: "Rua das Flores, 123",
    complement: "Apto 101",
    neighborhood: "Centro",
    city: "Fortaleza",
    state: "CE",
    cep: "60000-000",
    recipient: "João da Silva",
  },
  trackingCode: "BR123456789BR",
  trackingUrl: "https://rastreamento.correios.com.br/app/index.php",
  statusHistory: [
    { status: "Pedido realizado", date: "2026-03-15 10:30", completed: true },
    {
      status: "Pagamento confirmado",
      date: "2026-03-15 10:32",
      completed: true,
    },
    { status: "Em preparação", date: "2026-03-15 14:20", completed: true },
    { status: "Enviado", date: "2026-03-16 09:15", completed: true },
    { status: "Em trânsito", date: "2026-03-17 08:00", completed: true },
    { status: "Saiu para entrega", date: "2026-03-18 07:30", completed: false },
    { status: "Entregue", date: null, completed: false },
  ],
};

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const copyTrackingCode = () => {
    navigator.clipboard.writeText(mockOrder.trackingCode);
    toast.success("Código copiado!");
  };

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
    preparando: "Em preparação",
    enviado: "Enviado",
    entregue: "Entregue",
    cancelado: "Cancelado",
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/minha-conta/pedidos"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Pedido #{id}</h1>
            <p className="text-muted-foreground">
              Realizado em{" "}
              {new Date(mockOrder.date).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
        <span
          className={`px-3 py-1.5 rounded-full text-sm font-medium ${statusColors[mockOrder.status]}`}
        >
          {statusLabels[mockOrder.status]}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tracking */}
          {mockOrder.trackingCode && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Rastreamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Código de rastreio
                    </p>
                    <p className="font-mono font-semibold text-lg">
                      {mockOrder.trackingCode}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copyTrackingCode}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copiar
                    </Button>
                    <a
                      href={mockOrder.trackingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Rastrear
                    </a>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-4">
                  {mockOrder.statusHistory.map((event, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            event.completed
                              ? "bg-green-100 text-green-600"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {event.completed ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Clock className="h-5 w-5" />
                          )}
                        </div>
                        {index < mockOrder.statusHistory.length - 1 && (
                          <div
                            className={`w-0.5 h-8 mt-2 ${event.completed ? "bg-green-200" : "bg-muted"}`}
                          />
                        )}
                      </div>
                      <div className="pb-4">
                        <p
                          className={`font-medium ${event.completed ? "" : "text-muted-foreground"}`}
                        >
                          {event.status}
                        </p>
                        {event.date && (
                          <p className="text-sm text-muted-foreground">
                            {event.date}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Itens do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockOrder.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Tamanho: {item.size} • Quantidade: {item.quantity}
                    </p>
                    {item.customizations.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm font-medium">Personalizações:</p>
                        {item.customizations.map((c, i) => (
                          <p key={i} className="text-sm text-muted-foreground">
                            • {c.name}: {c.value} (+{formatCurrency(c.price)})
                          </p>
                        ))}
                      </div>
                    )}
                    <p className="font-semibold mt-2">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/minha-conta/suporte"
              className={buttonVariants({ variant: "outline" })}
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Preciso de Ajuda
            </Link>
            {mockOrder.status === "entregue" && (
              <Button variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Solicitar Troca/Devolução
              </Button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Delivery Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-5 w-5" />
                Endereço de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{mockOrder.shipping.recipient}</p>
              <p className="text-sm text-muted-foreground">
                {mockOrder.shipping.address}, {mockOrder.shipping.complement}
                <br />
                {mockOrder.shipping.neighborhood}
                <br />
                {mockOrder.shipping.city} - {mockOrder.shipping.state}
                <br />
                CEP: {mockOrder.shipping.cep}
              </p>
            </CardContent>
          </Card>

          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Resumo do Pagamento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(mockOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frete</span>
                <span>
                  {formatCurrency(mockOrder.shipping as unknown as number)}
                </span>
              </div>
              {mockOrder.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Desconto</span>
                  <span className="text-green-600">
                    -{formatCurrency(mockOrder.discount)}
                  </span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>{formatCurrency(mockOrder.total)}</span>
              </div>
              <div className="pt-2 border-t">
                <p className="text-sm text-muted-foreground">
                  Forma de pagamento
                </p>
                <p className="font-medium">{mockOrder.paymentMethod}</p>
                <p className="text-sm text-muted-foreground">
                  {mockOrder.installments}x de{" "}
                  {formatCurrency(mockOrder.total / mockOrder.installments)}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span className="text-green-600 font-medium">
                  {mockOrder.paymentStatus}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
