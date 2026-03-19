"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Category } from "@/types";

interface CategoriesSectionProps {
  categories: Category[];
}

const defaultCategoryImages: Record<string, string> = {
  "clubes-brasileiros":
    "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop",
  selecoes:
    "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=400&h=400&fit=crop",
  "clubes-europeus":
    "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=400&fit=crop",
  retro:
    "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&h=400&fit=crop",
  personalizadas:
    "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=400&h=400&fit=crop",
};

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Categorias</h2>
            <p className="text-muted-foreground mt-1">
              Encontre a camisa perfeita para você
            </p>
          </div>
          <Link
            href="/categorias"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/categoria/${category.slug}`}>
              <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="relative aspect-square">
                  <Image
                    src={
                      category.image ||
                      defaultCategoryImages[category.slug] ||
                      "/placeholder.jpg"
                    }
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-bold text-white text-sm md:text-base">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link
            href="/categorias"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            Ver todas as categorias <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
