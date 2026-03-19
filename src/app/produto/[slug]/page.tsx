"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Share2,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/format";
import { Product, ProductVariant, CartItemCustomization } from "@/types";
import { toast } from "sonner";

// Mock product data
const mockProduct: Product = {
  id: "1",
  name: "Camisa Flamengo I 26/27",
  slug: "camisa-flamengo-i-26-27",
  description:
    "A nova camisa oficial do Flamengo para a temporada 2026/2027 traz um design moderno que homenageia a história do clube. Confeccionada com tecnologia de ponta para oferecer conforto e performance, seja nas arquibancadas ou no dia a dia.\n\nMaterial: 100% Poliéster reciclado\nTecnologia Dri-FIT para controle de umidade\nGola redonda com acabamento premium\nEscudo bordado no peito\nLogotipo do patrocinador em silk premium",
  price: 299.9,
  originalPrice: 349.9,
  categoryId: "1",
  team: "Flamengo",
  league: "Brasileirão",
  season: "26/27",
  isActive: true,
  isFeatured: true,
  isNew: true,
  stock: 50,
  images: [
    {
      id: "1",
      productId: "1",
      url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=800&fit=crop",
      isPrimary: true,
      order: 0,
    },
    {
      id: "2",
      productId: "1",
      url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=800&fit=crop",
      isPrimary: false,
      order: 1,
    },
    {
      id: "3",
      productId: "1",
      url: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&h=800&fit=crop",
      isPrimary: false,
      order: 2,
    },
    {
      id: "4",
      productId: "1",
      url: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=800&fit=crop",
      isPrimary: false,
      order: 3,
    },
  ],
  variants: [
    { id: "v1", productId: "1", size: "PP", stock: 5 },
    { id: "v2", productId: "1", size: "P", stock: 10 },
    { id: "v3", productId: "1", size: "M", stock: 15 },
    { id: "v4", productId: "1", size: "G", stock: 12 },
    { id: "v5", productId: "1", size: "GG", stock: 8 },
    { id: "v6", productId: "1", size: "XG", stock: 0 },
  ],
  customizations: [
    {
      id: "c1",
      productId: "1",
      name: "Nome",
      type: "TEXT",
      price: 39.9,
      isRequired: false,
    },
    {
      id: "c2",
      productId: "1",
      name: "Número",
      type: "NUMBER",
      price: 29.9,
      isRequired: false,
    },
    {
      id: "c3",
      productId: "1",
      name: "Patch Libertadores",
      type: "PATCH",
      price: 19.9,
      isRequired: false,
    },
    {
      id: "c4",
      productId: "1",
      name: "Patch Brasileirão",
      type: "PATCH",
      price: 19.9,
      isRequired: false,
    },
  ],
};

const relatedProducts: Product[] = [
  {
    id: "2",
    name: "Camisa Flamengo II 26/27",
    slug: "camisa-flamengo-ii-26-27",
    description: "Camisa reserva do Flamengo",
    price: 299.9,
    categoryId: "1",
    team: "Flamengo",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: true,
    stock: 30,
    images: [
      {
        id: "2",
        productId: "2",
        url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "3",
    name: "Camisa Flamengo III 26/27",
    slug: "camisa-flamengo-iii-26-27",
    description: "Terceira camisa do Flamengo",
    price: 299.9,
    categoryId: "1",
    team: "Flamengo",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: false,
    stock: 20,
    images: [
      {
        id: "3",
        productId: "3",
        url: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
];

export default function ProductPage({
  params: _params,
}: {
  params: { slug: string };
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null,
  );
  const [quantity, setQuantity] = useState(1);
  const [customizations, setCustomizations] = useState<Record<string, string>>(
    {},
  );
  const [selectedPatches, setSelectedPatches] = useState<string[]>([]);
  const { addItem } = useCartStore();

  const product = mockProduct;
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100,
      )
    : 0;

  const handleAddToCart = () => {
    if (!selectedVariant) {
      toast.error("Selecione um tamanho");
      return;
    }

    const cartCustomizations: CartItemCustomization[] = [];

    // Add text/number customizations
    Object.entries(customizations).forEach(([customizationId, value]) => {
      if (value) {
        const customization = product.customizations?.find(
          (c) => c.id === customizationId,
        );
        if (customization) {
          cartCustomizations.push({
            customizationId,
            name: customization.name,
            type: customization.type,
            value,
            price: customization.price,
          });
        }
      }
    });

    // Add patches
    selectedPatches.forEach((patchId) => {
      const patch = product.customizations?.find((c) => c.id === patchId);
      if (patch) {
        cartCustomizations.push({
          customizationId: patchId,
          name: patch.name,
          type: patch.type,
          value: "Sim",
          price: patch.price,
        });
      }
    });

    addItem(product, selectedVariant, quantity, cartCustomizations);
    toast.success("Produto adicionado ao carrinho!");
  };

  const totalPrice = () => {
    let total = product.price * quantity;

    // Add customizations price
    Object.entries(customizations).forEach(([customizationId, value]) => {
      if (value) {
        const customization = product.customizations?.find(
          (c) => c.id === customizationId,
        );
        if (customization) {
          total += customization.price * quantity;
        }
      }
    });

    // Add patches price
    selectedPatches.forEach((patchId) => {
      const patch = product.customizations?.find((c) => c.id === patchId);
      if (patch) {
        total += patch.price * quantity;
      }
    });

    return total;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-primary">
          Início
        </Link>
        <span>/</span>
        <Link href="/produtos" className="hover:text-primary">
          Produtos
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
            <Image
              src={product.images?.[selectedImage]?.url || "/placeholder.jpg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {hasDiscount && (
              <Badge className="absolute top-4 left-4 bg-red-500">
                -{discountPercentage}% OFF
              </Badge>
            )}
            {product.isNew && (
              <Badge className="absolute top-4 right-4 bg-blue-500">Novo</Badge>
            )}

            {/* Navigation Arrows */}
            {product.images && product.images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full opacity-80 hover:opacity-100"
                  onClick={() =>
                    setSelectedImage((prev) =>
                      prev === 0 ? product.images!.length - 1 : prev - 1,
                    )
                  }
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full opacity-80 hover:opacity-100"
                  onClick={() =>
                    setSelectedImage((prev) =>
                      prev === product.images!.length - 1 ? 0 : prev + 1,
                    )
                  }
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                >
                  <Image
                    src={image.url}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Title and Team */}
          <div>
            {product.team && (
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
                {product.team} • {product.season}
              </p>
            )}
            <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${star <= 4 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              (127 avaliações)
            </span>
          </div>

          {/* Price */}
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-primary">
                {formatCurrency(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatCurrency(product.originalPrice!)}
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              ou 12x de {formatCurrency(product.price / 12)} sem juros
            </p>
            <p className="text-sm text-green-600 font-medium">
              {formatCurrency(product.price * 0.9)} à vista no PIX (10% off)
            </p>
          </div>

          <Separator />

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-base font-semibold">Tamanho</Label>
              <button className="text-sm text-primary hover:underline">
                Guia de tamanhos
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants?.map((variant) => (
                <Button
                  key={variant.id}
                  variant={
                    selectedVariant?.id === variant.id ? "default" : "outline"
                  }
                  size="lg"
                  disabled={variant.stock === 0}
                  onClick={() => setSelectedVariant(variant)}
                  className="min-w-15"
                >
                  {variant.size}
                </Button>
              ))}
            </div>
            {selectedVariant &&
              selectedVariant.stock <= 5 &&
              selectedVariant.stock > 0 && (
                <p className="text-sm text-orange-600 mt-2">
                  Apenas {selectedVariant.stock} unidades restantes!
                </p>
              )}
          </div>

          {/* Customizations */}
          {product.customizations && product.customizations.length > 0 && (
            <div className="space-y-4">
              <Label className="text-base font-semibold">
                Personalização (opcional)
              </Label>

              {/* Name */}
              {product.customizations
                .filter((c) => c.type === "TEXT")
                .map((customization) => (
                  <div key={customization.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={customization.id}>
                        {customization.name}
                      </Label>
                      <span className="text-sm text-muted-foreground">
                        +{formatCurrency(customization.price)}
                      </span>
                    </div>
                    <Input
                      id={customization.id}
                      placeholder={`Digite o ${customization.name.toLowerCase()}`}
                      maxLength={15}
                      value={customizations[customization.id] || ""}
                      onChange={(e) =>
                        setCustomizations((prev) => ({
                          ...prev,
                          [customization.id]: e.target.value.toUpperCase(),
                        }))
                      }
                    />
                  </div>
                ))}

              {/* Number */}
              {product.customizations
                .filter((c) => c.type === "NUMBER")
                .map((customization) => (
                  <div key={customization.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={customization.id}>
                        {customization.name}
                      </Label>
                      <span className="text-sm text-muted-foreground">
                        +{formatCurrency(customization.price)}
                      </span>
                    </div>
                    <Input
                      id={customization.id}
                      type="number"
                      placeholder="00"
                      min={0}
                      max={99}
                      value={customizations[customization.id] || ""}
                      onChange={(e) =>
                        setCustomizations((prev) => ({
                          ...prev,
                          [customization.id]: e.target.value,
                        }))
                      }
                      className="w-24"
                    />
                  </div>
                ))}

              {/* Patches */}
              {product.customizations.filter((c) => c.type === "PATCH").length >
                0 && (
                <div className="space-y-2">
                  <Label>Patches</Label>
                  <div className="space-y-2">
                    {product.customizations
                      .filter((c) => c.type === "PATCH")
                      .map((patch) => (
                        <div
                          key={patch.id}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              id={patch.id}
                              checked={selectedPatches.includes(patch.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedPatches((prev) => [
                                    ...prev,
                                    patch.id,
                                  ]);
                                } else {
                                  setSelectedPatches((prev) =>
                                    prev.filter((p) => p !== patch.id),
                                  );
                                }
                              }}
                              className="w-4 h-4"
                            />
                            <Label
                              htmlFor={patch.id}
                              className="cursor-pointer"
                            >
                              {patch.name}
                            </Label>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            +{formatCurrency(patch.price)}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <Separator />

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <Label className="text-base font-semibold">Quantidade</Label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity((prev) => prev + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <span className="font-semibold">Total:</span>
            <span className="text-2xl font-bold text-primary">
              {formatCurrency(totalPrice())}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              <ShoppingCart className="h-5 w-5 mr-2" />
              Adicionar ao Carrinho
            </Button>
            <Button size="lg" variant="outline">
              <Heart className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Shipping */}
          <div className="flex items-center gap-3 p-4 border rounded-lg">
            <Truck className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <p className="font-medium">Calcular frete e prazo</p>
              <div className="flex gap-2 mt-2">
                <Input placeholder="CEP" className="w-32" />
                <Button variant="outline">Calcular</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-12">
        <Tabs defaultValue="description">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="description">Descrição</TabsTrigger>
            <TabsTrigger value="specs">Especificações</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações (127)</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p className="whitespace-pre-line">{product.description}</p>
            </div>
          </TabsContent>
          <TabsContent value="specs" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Composição</h4>
                <p className="text-muted-foreground">
                  100% Poliéster reciclado
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Tecnologia</h4>
                <p className="text-muted-foreground">
                  Dri-FIT para controle de umidade
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Gola</h4>
                <p className="text-muted-foreground">
                  Redonda com acabamento premium
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Origem</h4>
                <p className="text-muted-foreground">Importado</p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              {/* Review Summary */}
              <div className="flex items-center gap-8 p-6 border rounded-lg">
                <div className="text-center">
                  <p className="text-4xl font-bold">4.8</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= 5 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    127 avaliações
                  </p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-sm w-3">{rating}</span>
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-400"
                          style={{
                            width:
                              rating === 5
                                ? "70%"
                                : rating === 4
                                  ? "20%"
                                  : "5%",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Individual Reviews */}
              <div className="space-y-4">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-semibold">
                        JB
                      </div>
                      <div>
                        <p className="font-medium">João B.</p>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${star <= 5 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground ml-auto">
                        há 2 dias
                      </span>
                    </div>
                    <p className="text-muted-foreground">
                      Camisa de excelente qualidade! O material é muito
                      confortável e o acabamento é impecável. Chegou dentro do
                      prazo e a personalização ficou perfeita. Recomendo!
                    </p>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full">
                Ver todas as avaliações
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Produtos Relacionados</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {relatedProducts.map((product) => (
            <Link key={product.id} href={`/produto/${product.slug}`}>
              <div className="group border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-square bg-muted">
                  <Image
                    src={product.images?.[0]?.url || "/placeholder.jpg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-sm line-clamp-2 group-hover:text-primary">
                    {product.name}
                  </h3>
                  <p className="text-lg font-bold text-primary mt-2">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
