import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Category } from "@/types";

export const metadata: Metadata = {
  title: "Categorias | JN FutShirt",
  description:
    "Explore todas as categorias de camisas de futebol da JN FutShirt.",
};

const categories: Category[] = [
  {
    id: "1",
    name: "Clubes Brasileiros",
    slug: "clubes-brasileiros",
    description:
      "Camisas dos maiores clubes do Brasil - Flamengo, Corinthians, Palmeiras, São Paulo e muito mais!",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "2",
    name: "Seleções",
    slug: "selecoes",
    description:
      "Camisas das seleções de todo o mundo - Brasil, Argentina, Alemanha, França e todas as seleções da Copa do Mundo 2026!",
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "3",
    name: "Clubes Europeus",
    slug: "clubes-europeus",
    description:
      "Camisas dos gigantes da Europa - Real Madrid, Barcelona, Manchester City, Liverpool, PSG e muito mais!",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "4",
    name: "Retrô",
    slug: "retro",
    description:
      "Camisas históricas e clássicas - Reviva os grandes momentos do futebol com nossas réplicas retrô!",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "5",
    name: "Personalizadas",
    slug: "personalizadas",
    description:
      "Crie sua própria camisa! Adicione seu nome, número e muito mais. Qualidade premium garantida.",
    image:
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600&h=400&fit=crop",
    isActive: true,
  },
];

export default function CategoriasPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Categorias</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore nossa coleção completa de camisas de futebol. De clubes
          brasileiros a seleções do mundo todo!
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid gap-6">
        {categories.map((category, index) => (
          <Link key={category.id} href={`/categoria/${category.slug}`}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div
                className={`grid md:grid-cols-2 ${index % 2 === 1 ? "md:grid-flow-dense" : ""}`}
              >
                <div
                  className={`relative aspect-video md:aspect-auto min-h-50 ${index % 2 === 1 ? "md:col-start-2" : ""}`}
                >
                  <Image
                    src={category.image || ""}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="flex flex-col justify-center p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {category.name}
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-primary font-medium">
                    Ver produtos
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </CardContent>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Copa do Mundo Banner */}
      <div className="mt-12 bg-linear-to-r from-green-600 to-yellow-500 text-white rounded-xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Copa do Mundo 2026</h2>
        <p className="text-xl mb-6 opacity-90">
          A maior competição do mundo está chegando! Garanta já a camisa da sua
          seleção favorita.
        </p>
        <Link
          href="/categoria/selecoes"
          className="inline-flex items-center justify-center rounded-md bg-white text-green-600 px-8 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
        >
          Ver Seleções
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
