"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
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

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    value: "contato@jnfutshirt.com.br",
    description: "Respondemos em até 24 horas",
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "(11) 99999-9999",
    description: "WhatsApp disponível",
  },
  {
    icon: MapPin,
    title: "Endereço",
    value: "São Paulo - SP",
    description: "Loja virtual - Enviamos para todo Brasil",
  },
  {
    icon: Clock,
    title: "Horário de Atendimento",
    value: "Seg a Sex: 9h às 18h",
    description: "Sáb: 9h às 13h",
  },
];

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envio
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Entre em Contato</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Estamos aqui para ajudar! Entre em contato conosco por qualquer um dos
          canais abaixo.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {contactInfo.map((info) => (
          <Card key={info.title}>
            <CardContent className="pt-6 text-center">
              <info.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-1">{info.title}</h3>
              <p className="text-sm font-medium">{info.value}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {info.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              Envie sua Mensagem
            </CardTitle>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="text-center py-8">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                <h3 className="text-xl font-semibold mb-2">
                  Mensagem Enviada!
                </h3>
                <p className="text-muted-foreground mb-4">
                  Recebemos sua mensagem e responderemos em breve.
                </p>
                <Button onClick={() => setSubmitted(false)}>
                  Enviar outra mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome completo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(v) =>
                        setFormData({ ...formData, subject: v || "" })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="duvida">
                          Dúvida sobre produto
                        </SelectItem>
                        <SelectItem value="pedido">
                          Informações sobre pedido
                        </SelectItem>
                        <SelectItem value="troca">
                          Troca ou devolução
                        </SelectItem>
                        <SelectItem value="parceria">
                          Parceria comercial
                        </SelectItem>
                        <SelectItem value="outro">Outro assunto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* FAQ Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Perguntas Frequentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-1">Qual o prazo de entrega?</h4>
              <p className="text-sm text-muted-foreground">
                O prazo varia de acordo com a região, geralmente entre 3 a 15
                dias úteis.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Posso trocar minha camisa?</h4>
              <p className="text-sm text-muted-foreground">
                Sim! Aceitamos trocas em até 30 dias após o recebimento.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">As camisas são originais?</h4>
              <p className="text-sm text-muted-foreground">
                Trabalhamos com réplicas de alta qualidade, idênticas às
                originais.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Quais formas de pagamento?</h4>
              <p className="text-sm text-muted-foreground">
                Aceitamos PIX, cartão de crédito (até 12x) e boleto bancário.
              </p>
            </div>
            <Button variant="outline" className="w-full" asChild>
              <a href="/faq">Ver todas as perguntas</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
