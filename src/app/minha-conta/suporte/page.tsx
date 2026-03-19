"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MessageSquare,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  Paperclip,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

// Mock tickets data
const mockTickets = [
  {
    id: "TK001",
    subject: "Dúvida sobre tamanho",
    category: "produto",
    status: "aberto",
    createdAt: "2026-03-20 14:30",
    lastUpdate: "2026-03-20 15:45",
    messages: [
      {
        id: 1,
        sender: "user",
        message:
          "Olá, gostaria de saber se a camisa Brasil 26/27 veste grande ou pequeno. Uso normalmente tamanho M.",
        date: "2026-03-20 14:30",
      },
      {
        id: 2,
        sender: "support",
        message:
          "Olá! As camisas da linha torcedor vestem normalmente. Se você usa M no dia a dia, o M da nossa loja deve servir perfeitamente. Caso tenha dúvidas, temos a política de troca gratuita!",
        date: "2026-03-20 15:45",
      },
    ],
  },
  {
    id: "TK002",
    subject: "Pedido atrasado #JN12345678",
    category: "pedido",
    status: "resolvido",
    createdAt: "2026-03-15 10:00",
    lastUpdate: "2026-03-16 09:00",
    messages: [
      {
        id: 1,
        sender: "user",
        message:
          "Meu pedido está com prazo de entrega esgotado e ainda não chegou.",
        date: "2026-03-15 10:00",
      },
      {
        id: 2,
        sender: "support",
        message:
          "Pedimos desculpas pelo transtorno! Verificamos e o pedido foi despachado ontem. O código de rastreio é BR123456789BR. A previsão de entrega é até amanhã.",
        date: "2026-03-15 11:30",
      },
      {
        id: 3,
        sender: "user",
        message: "Recebi o pedido! Obrigado pela ajuda.",
        date: "2026-03-16 09:00",
      },
    ],
  },
];

export default function SupportPage() {
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<
    (typeof mockTickets)[0] | null
  >(null);
  const [newMessage, setNewMessage] = useState("");
  const [newTicket, setNewTicket] = useState({
    category: "",
    subject: "",
    message: "",
    orderNumber: "",
  });

  const statusColors: Record<string, string> = {
    aberto: "bg-yellow-100 text-yellow-700",
    "em-andamento": "bg-blue-100 text-blue-700",
    resolvido: "bg-green-100 text-green-700",
    fechado: "bg-gray-100 text-gray-700",
  };

  const statusLabels: Record<string, string> = {
    aberto: "Aberto",
    "em-andamento": "Em Andamento",
    resolvido: "Resolvido",
    fechado: "Fechado",
  };

  const categoryLabels: Record<string, string> = {
    pedido: "Pedido",
    produto: "Produto",
    entrega: "Entrega",
    pagamento: "Pagamento",
    troca: "Troca/Devolução",
    outro: "Outro",
  };

  const handleCreateTicket = () => {
    if (!newTicket.category || !newTicket.subject || !newTicket.message) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    toast.success("Chamado criado com sucesso! Responderemos em breve.");
    setIsNewTicketOpen(false);
    setNewTicket({ category: "", subject: "", message: "", orderNumber: "" });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    toast.success("Mensagem enviada!");
    setNewMessage("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/minha-conta"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Suporte</h1>
            <p className="text-muted-foreground">
              Gerencie seus chamados de atendimento
            </p>
          </div>
        </div>

        <Dialog open={isNewTicketOpen} onOpenChange={setIsNewTicketOpen}>
          <DialogTrigger
            render={
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Novo Chamado
              </Button>
            }
          />
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Abrir Novo Chamado</DialogTitle>
              <DialogDescription>
                Preencha os dados abaixo e nossa equipe responderá em breve.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categoria *</Label>
                <Select
                  value={newTicket.category}
                  onValueChange={(value) =>
                    setNewTicket({ ...newTicket, category: value || "" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pedido">Pedido</SelectItem>
                    <SelectItem value="produto">Produto</SelectItem>
                    <SelectItem value="entrega">Entrega</SelectItem>
                    <SelectItem value="pagamento">Pagamento</SelectItem>
                    <SelectItem value="troca">Troca/Devolução</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(newTicket.category === "pedido" ||
                newTicket.category === "entrega" ||
                newTicket.category === "troca") && (
                <div className="space-y-2">
                  <Label htmlFor="orderNumber">Número do Pedido</Label>
                  <Input
                    id="orderNumber"
                    placeholder="Ex: JN12345678"
                    value={newTicket.orderNumber}
                    onChange={(e) =>
                      setNewTicket({
                        ...newTicket,
                        orderNumber: e.target.value,
                      })
                    }
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="subject">Assunto *</Label>
                <Input
                  id="subject"
                  placeholder="Resumo do problema"
                  value={newTicket.subject}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, subject: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Mensagem *</Label>
                <Textarea
                  id="message"
                  placeholder="Descreva detalhadamente sua dúvida ou problema..."
                  className="min-h-32"
                  value={newTicket.message}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, message: e.target.value })
                  }
                />
              </div>

              <Button className="w-full" onClick={handleCreateTicket}>
                Enviar Chamado
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Help */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <h2 className="font-semibold mb-4">Precisa de ajuda rápida?</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              href="/perguntas-frequentes"
              className="p-4 border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <AlertCircle className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p className="font-medium">FAQ</p>
              <p className="text-sm text-muted-foreground">
                Dúvidas frequentes
              </p>
            </Link>
            <a
              href="https://wa.me/5585999469423"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <MessageSquare className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="font-medium">WhatsApp</p>
              <p className="text-sm text-muted-foreground">
                Atendimento rápido
              </p>
            </a>
            <Link
              href="/minha-conta/pedidos"
              className="p-4 border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <Clock className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="font-medium">Meus Pedidos</p>
              <p className="text-sm text-muted-foreground">Rastrear entrega</p>
            </Link>
            <Link
              href="/trocas-devolucoes"
              className="p-4 border rounded-lg hover:bg-muted transition-colors text-center"
            >
              <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="font-medium">Trocas</p>
              <p className="text-sm text-muted-foreground">
                Política de trocas
              </p>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Tickets List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Meus Chamados</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {mockTickets.length > 0 ? (
                mockTickets.map((ticket) => (
                  <button
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`w-full text-left p-4 border-b last:border-0 hover:bg-muted transition-colors ${
                      selectedTicket?.id === ticket.id ? "bg-muted" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium line-clamp-1">
                          {ticket.subject}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {categoryLabels[ticket.category]} • #{ticket.id}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium shrink-0 ${statusColors[ticket.status]}`}
                      >
                        {statusLabels[ticket.status]}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Última atualização: {ticket.lastUpdate}
                    </p>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Você não tem chamados abertos
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Ticket Detail / Chat */}
        <div className="lg:col-span-2">
          {selectedTicket ? (
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{selectedTicket.subject}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      #{selectedTicket.id} •{" "}
                      {categoryLabels[selectedTicket.category]} • Criado em{" "}
                      {selectedTicket.createdAt}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[selectedTicket.status]}`}
                  >
                    {statusLabels[selectedTicket.status]}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {selectedTicket.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p
                        className={`text-xs mt-1 ${msg.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                      >
                        {msg.date}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
              {selectedTicket.status !== "resolvido" &&
                selectedTicket.status !== "fechado" && (
                  <div className="border-t p-4">
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon">
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <Input
                        placeholder="Digite sua mensagem..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                      />
                      <Button onClick={handleSendMessage}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">
                  Selecione um chamado
                </h2>
                <p className="text-muted-foreground mb-6">
                  Escolha um chamado da lista para ver os detalhes ou abra um
                  novo chamado.
                </p>
                <Button onClick={() => setIsNewTicketOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Chamado
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
