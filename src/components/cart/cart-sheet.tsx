"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/format";

export function CartSheet() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getCustomizationsTotal,
    clearCart,
  } = useCartStore();
  const subtotal = getSubtotal();
  const customizationsTotal = getCustomizationsTotal();
  const total = subtotal + customizationsTotal;

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Seu Carrinho ({items.length})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground" />
            <div>
              <h3 className="font-semibold text-lg">Seu carrinho está vazio</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Adicione produtos para continuar comprando
              </p>
            </div>
            <Link
              href="/produtos"
              onClick={closeCart}
              className={buttonVariants()}
            >
              Ver Produtos
            </Link>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-muted shrink-0">
                      {item.product.images?.[0]?.url ? (
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <ShoppingBag className="h-8 w-8" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-medium text-sm line-clamp-2">
                            {item.product.name}
                          </h4>
                          {item.variant && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Tamanho: {item.variant.size}
                              {item.variant.color &&
                                ` | Cor: ${item.variant.color}`}
                            </p>
                          )}
                          {item.customizations &&
                            item.customizations.length > 0 && (
                              <div className="text-xs text-muted-foreground mt-0.5">
                                {item.customizations.map((c, i) => (
                                  <span key={i}>
                                    {c.name}: {c.value}
                                    {i < item.customizations!.length - 1
                                      ? " | "
                                      : ""}
                                  </span>
                                ))}
                              </div>
                            )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 shrink-0"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm">
                            {formatCurrency(
                              (item.variant?.price || item.product.price) *
                                item.quantity,
                            )}
                          </p>
                          {item.customizations &&
                            item.customizations.length > 0 && (
                              <p className="text-xs text-muted-foreground">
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
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {customizationsTotal > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Personalizações
                    </span>
                    <span>{formatCurrency(customizationsTotal)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="grid gap-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className={buttonVariants({ size: "lg" })}
                >
                  Finalizar Compra
                </Link>
                <Link
                  href="/carrinho"
                  onClick={closeCart}
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  Ver Carrinho
                </Link>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground"
                onClick={clearCart}
              >
                Limpar carrinho
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
