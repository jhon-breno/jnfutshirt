"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, Tag } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/format";
import { useState } from "react";
import { toast } from "sonner";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    getSubtotal,
    getCustomizationsTotal,
    clearCart,
  } = useCartStore();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);

  const subtotal = getSubtotal();
  const customizationsTotal = getCustomizationsTotal();
  const shipping = subtotal >= 299 ? 0 : 29.9;
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.discount) / 100
    : 0;
  const total = subtotal + customizationsTotal + shipping - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === "PRIMEIRACOMPRA") {
      setAppliedCoupon({ code: "PRIMEIRACOMPRA", discount: 10 });
      toast.success("Cupom aplicado! 10% de desconto");
    } else if (couponCode.toUpperCase() === "FRETE") {
      toast.success("Frete grátis aplicado!");
    } else {
      toast.error("Cupom inválido ou expirado");
    }
    setCouponCode("");
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.success("Cupom removido");
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h1>
          <p className="text-muted-foreground mb-8">
            Adicione produtos ao seu carrinho para continuar comprando
          </p>
          <Link href="/produtos" className={buttonVariants({ size: "lg" })}>
            Ver Produtos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/produtos"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Meu Carrinho</h1>
          <p className="text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "itens"}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
              {/* Image */}
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-muted shrink-0">
                {item.product.images?.[0]?.url ? (
                  <Image
                    src={item.product.images[0].url}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div>
                    <Link
                      href={`/produto/${item.product.slug}`}
                      className="font-medium hover:text-primary line-clamp-2"
                    >
                      {item.product.name}
                    </Link>
                    {item.variant && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Tamanho: {item.variant.size}
                      </p>
                    )}
                    {item.customizations && item.customizations.length > 0 && (
                      <div className="text-sm text-muted-foreground mt-1">
                        <p className="font-medium text-foreground">
                          Personalizações:
                        </p>
                        {item.customizations.map((c, i) => (
                          <p key={i}>
                            • {c.name}: {c.value} (+{formatCurrency(c.price)})
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0 text-destructive hover:text-destructive"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex items-center justify-between mt-4">
                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="font-semibold">
                      {formatCurrency(
                        (item.variant?.price || item.product.price) *
                          item.quantity,
                      )}
                    </p>
                    {item.customizations && item.customizations.length > 0 && (
                      <p className="text-sm text-muted-foreground">
                        +
                        {formatCurrency(
                          item.customizations.reduce(
                            (acc, c) => acc + c.price,
                            0,
                          ) * item.quantity,
                        )}{" "}
                        personalização
                      </p>
                    )}
                    {item.product.originalPrice && (
                      <p className="text-sm text-muted-foreground line-through">
                        {formatCurrency(
                          item.product.originalPrice * item.quantity,
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Clear Cart */}
          <Button
            variant="ghost"
            className="text-destructive"
            onClick={clearCart}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Limpar Carrinho
          </Button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 border rounded-lg p-6 space-y-6">
            <h2 className="text-lg font-semibold">Resumo do Pedido</h2>

            {/* Coupon */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Cupom de desconto</label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-700">
                      {appliedCoupon.code}
                    </span>
                    <span className="text-sm text-green-600">
                      (-{appliedCoupon.discount}%)
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={removeCoupon}>
                    Remover
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite o cupom"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <Button variant="outline" onClick={handleApplyCoupon}>
                    Aplicar
                  </Button>
                </div>
              )}
            </div>

            <Separator />

            {/* Totals */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {customizationsTotal > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Personalizações</span>
                  <span>{formatCurrency(customizationsTotal)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frete</span>
                {shipping === 0 ? (
                  <span className="text-green-600 font-medium">Grátis</span>
                ) : (
                  <span>{formatCurrency(shipping)}</span>
                )}
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Desconto</span>
                  <span className="text-green-600">
                    -{formatCurrency(discount)}
                  </span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                ou 12x de {formatCurrency(total / 12)} sem juros
              </p>
            </div>

            {/* Free Shipping Progress */}
            {shipping > 0 && (
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm mb-2">
                  Falta{" "}
                  <span className="font-semibold text-primary">
                    {formatCurrency(299 - subtotal)}
                  </span>{" "}
                  para frete grátis!
                </p>
                <div className="h-2 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{
                      width: `${Math.min((subtotal / 299) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className={buttonVariants({ size: "lg", className: "w-full" })}
            >
              Finalizar Compra
            </Link>

            {/* Continue Shopping */}
            <Link
              href="/produtos"
              className={buttonVariants({
                variant: "outline",
                className: "w-full",
              })}
            >
              Continuar Comprando
            </Link>

            {/* Security Info */}
            <p className="text-xs text-center text-muted-foreground">
              🔒 Compra 100% segura • Parcele em até 12x sem juros
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
