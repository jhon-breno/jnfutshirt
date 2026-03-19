import { Metadata } from "next";
import Image from "next/image";
import { Trophy, Users, Heart, Truck, Shield, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sobre Nós | JN FutShirt",
  description:
    "Conheça a história da JN FutShirt, a maior loja de camisas de futebol do Brasil.",
};

const stats = [
  { label: "Clientes Satisfeitos", value: "1.000+", icon: Users },
  { label: "Camisas Vendidas", value: "10.000+", icon: Trophy },
  { label: "Ano no Mercado", value: "1+", icon: Award },
];

const values = [
  {
    icon: Heart,
    title: "Paixão pelo Futebol",
    description:
      "Somos apaixonados pelo futebol e entendemos o que significa vestir a camisa do seu time do coração.",
  },
  {
    icon: Shield,
    title: "Qualidade Garantida",
    description:
      "Trabalhamos apenas com produtos de alta qualidade, garantindo durabilidade e conforto.",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description:
      "Enviamos para todo o Brasil com agilidade e segurança, para você receber sua camisa o mais rápido possível.",
  },
];

export default function SobrePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Sobre a JN FutShirt</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Novos no mercado, mas com o compromisso de levar produtos de qualidade
          a preços que não fujam da realidade do cidadão brasileiro.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {stats.map((stat) => (
          <Card key={stat.label} className="text-center">
            <CardContent className="pt-6">
              <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* História */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-4">Nossa História</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A JN FutShirt nasceu em 2025 da paixão de dois amigos pelo
              futebol. Somos novos no mercado, mas chegamos com um propósito
              claro: oferecer camisas de qualidade a preços acessíveis para o
              torcedor brasileiro.
            </p>
            <p>
              Desde o início, buscamos parcerias com os melhores fornecedores,
              garantindo aos nossos clientes acesso às camisas mais desejadas,
              tanto de clubes nacionais quanto internacionais, sem pesar no
              bolso.
            </p>
            <p>
              Hoje, com uma equipe dedicada e apaixonada, atendemos torcedores
              de todo o Brasil, levando a emoção do futebol para milhares de
              lares. Nossa missão é proporcionar a melhor experiência de compra,
              com produtos de qualidade e preços justos.
            </p>
          </div>
        </div>
        <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
          <Image
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop"
            alt="Torcida de futebol"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Valores */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Nossos Valores</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value) => (
            <Card key={value.title}>
              <CardContent className="pt-6">
                <value.icon className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Copa do Mundo 2026 */}
      <div className="bg-gradient-to-r from-green-600 to-yellow-500 text-white rounded-xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Copa do Mundo 2026</h2>
        <p className="text-xl mb-4 opacity-90">
          Estamos prontos para a maior competição do mundo! Confira nossa
          coleção especial de camisas das seleções.
        </p>
        <p className="text-lg opacity-80">
          Brasil, Argentina, Alemanha, França e muito mais - todas as seleções
          em um só lugar!
        </p>
      </div>
    </div>
  );
}
