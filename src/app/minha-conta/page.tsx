"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Package,
  MapPin,
  Heart,
  LogOut,
  ChevronRight,
  Settings,
  HelpCircle,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/store/auth-store";
import { toast } from "sonner";

export default function MyAccountPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { user, isAuthenticated, logout, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Redirecionar se não autenticado (nem Google, nem credenciais)
  useEffect(() => {
    if (status === "loading") return; // Aguardar verificação

    if (!session && !isAuthenticated) {
      router.push("/entrar");
    }
  }, [session, status, isAuthenticated, router]);

  const handleLogout = async () => {
    // Logout do NextAuth (Google)
    if (session) {
      await signOut({ redirect: false });
    }
    // Logout do Zustand store (credenciais)
    logout();
    toast.success("Você saiu da sua conta");
    router.push("/");
  };

  // Determinar dados do usuário (priorizar sessão Google)
  const currentUser = session?.user || user;
  const userName = currentUser?.name || "Usuário";
  const userEmail = currentUser?.email || "";
  const userImage = currentUser?.image || (user as { avatar?: string })?.avatar;

  // Mostrar loading enquanto verifica sessão
  if (status === "loading") {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  // Se não autenticado, não renderizar (redirecionando)
  if (!session && !isAuthenticated) {
    return null;
  }

  const menuItems = [
    {
      icon: Package,
      label: "Meus Pedidos",
      href: "/minha-conta/pedidos",
      description: "Acompanhe seus pedidos",
    },
    {
      icon: MapPin,
      label: "Endereços",
      href: "/minha-conta/enderecos",
      description: "Gerencie seus endereços",
    },
    {
      icon: Heart,
      label: "Favoritos",
      href: "/minha-conta/favoritos",
      description: "Produtos salvos",
    },
    {
      icon: Settings,
      label: "Dados da Conta",
      href: "/minha-conta/dados",
      description: "Informações pessoais",
    },
    {
      icon: HelpCircle,
      label: "Suporte",
      href: "/minha-conta/suporte",
      description: "Ajuda e atendimento",
    },
  ];

  // Mock recent orders
  const recentOrders = [
    {
      id: "JN12345678",
      date: "2026-03-15",
      status: "entregue",
      total: 299.9,
      items: 2,
    },
    {
      id: "JN12345679",
      date: "2026-03-20",
      status: "enviado",
      total: 189.9,
      items: 1,
    },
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
    preparando: "Em preparação",
    enviado: "Enviado",
    entregue: "Entregue",
    cancelado: "Cancelado",
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={userImage || undefined} />
            <AvatarFallback className="text-xl bg-primary text-primary-foreground">
              {userName?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">
              Olá, {userName?.split(" ")[0] || "Cliente"}!
            </h1>
            <p className="text-muted-foreground">{userEmail}</p>
          </div>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Sair
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Menu */}
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-0">
              {menuItems.map((item, index) => (
                <Link key={item.href} href={item.href}>
                  <div
                    className={`flex items-center justify-between p-4 hover:bg-muted transition-colors ${index !== menuItems.length - 1 ? "border-b" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-primary">5</p>
                <p className="text-sm text-muted-foreground">Pedidos</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-green-600">4</p>
                <p className="text-sm text-muted-foreground">Entregues</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">1</p>
                <p className="text-sm text-muted-foreground">Em trânsito</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-red-500">3</p>
                <p className="text-sm text-muted-foreground">Favoritos</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Pedidos Recentes</CardTitle>
              <Link
                href="/minha-conta/pedidos"
                className="text-sm text-primary hover:underline"
              >
                Ver todos
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <Link
                    key={order.id}
                    href={`/minha-conta/pedidos/${order.id}`}
                  >
                    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                          <Package className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">Pedido #{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString("pt-BR")} •{" "}
                            {order.items} {order.items === 1 ? "item" : "itens"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}
                        >
                          {statusLabels[order.status]}
                        </span>
                        <p className="text-sm font-medium mt-1">
                          {order.total.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          })}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-8">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Você ainda não fez nenhum pedido
                  </p>
                  <Link
                    href="/produtos"
                    className={buttonVariants({ className: "mt-4" })}
                  >
                    Começar a Comprar
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Help Section */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Precisa de ajuda?</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Nossa equipe está pronta para te ajudar com dúvidas sobre
                    pedidos, trocas e devoluções.
                  </p>
                  <div className="flex gap-3">
                    <Link
                      href="/minha-conta/suporte"
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      Abrir Chamado
                    </Link>
                    <a
                      href="https://wa.me/5585999469423"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
