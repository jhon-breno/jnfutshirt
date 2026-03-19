"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100,
      )
    : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, undefined, 1);
  };

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
      <Link href={`/produto/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {primaryImage?.url ? (
            <Image
              src={primaryImage.url}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-blue-500 hover:bg-blue-600">Novo</Badge>
            )}
            {hasDiscount && (
              <Badge className="bg-red-500 hover:bg-red-600">
                -{discountPercentage}%
              </Badge>
            )}
            {product.isFeatured && (
              <Badge className="bg-yellow-500 hover:bg-yellow-600 text-black">
                Destaque
              </Badge>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full shadow-md"
              onClick={(e) => e.preventDefault()}
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full shadow-md"
              onClick={(e) => e.preventDefault()}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          {/* Add to Cart */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="secondary"
              className="w-full"
              size="sm"
              onClick={handleQuickAdd}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          {/* Team/League */}
          {product.team && (
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {product.team}
            </p>
          )}

          {/* Name */}
          <h3 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Season */}
          {product.season && (
            <p className="text-xs text-muted-foreground mt-1">
              Temporada {product.season}
            </p>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-lg font-bold text-primary">
              {formatCurrency(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                {formatCurrency(product.originalPrice!)}
              </span>
            )}
          </div>

          {/* Installments */}
          <p className="text-xs text-muted-foreground mt-1">
            ou 12x de {formatCurrency(product.price / 12)}
          </p>
        </CardContent>
      </Link>
    </Card>
  );
}
