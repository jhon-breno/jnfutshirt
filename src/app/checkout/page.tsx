"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CreditCard,
  QrCode,
  Barcode,
  ShoppingBag,
  Truck,
  MapPin,
  Lock,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

type Step = "dados" | "endereco" | "pagamento" | "confirmacao";

export default function CheckoutPage() {
  const { items, getSubtotal, getCustomizationsTotal, clearCart } =
    useCartStore();
  const [step, setStep] = useState<Step>("dados");
  const [paymentMethod, setPaymentMethod] = useState("pix");
  const [isLoading, setIsLoading] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    // Dados pessoais
    name: "",
    email: "",
    phone: "",
    cpf: "",
    // Endereço
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    // Cartão
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvv: "",
    installments: "1",
  });

  const subtotal = getSubtotal();
  const customizationsTotal = getCustomizationsTotal();
  const shipping = subtotal >= 299 ? 0 : 29.9;
  const total = subtotal + customizationsTotal + shipping;

  // Generate order ID once
  const orderIdRef = useRef(
    `JN${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
  );
  const orderId = orderIdRef.current;

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCepSearch = async () => {
    const cep = formData.cep.replace(/\D/g, "");
    if (cep.length !== 8) {
      toast.error("CEP inválido");
      return;
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        toast.error("CEP não encontrado");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        street: data.logradouro,
        neighborhood: data.bairro,
        city: data.localidade,
        state: data.uf,
      }));
      toast.success("Endereço encontrado!");
    } catch {
      toast.error("Erro ao buscar CEP");
    }
  };

  const validateStep = (currentStep: Step): boolean => {
    switch (currentStep) {
      case "dados":
        if (
          !formData.name ||
          !formData.email ||
          !formData.phone ||
          !formData.cpf
        ) {
          toast.error("Preencha todos os campos obrigatórios");
          return false;
        }
        return true;
      case "endereco":
        if (
          !formData.cep ||
          !formData.street ||
          !formData.number ||
          !formData.neighborhood ||
          !formData.city ||
          !formData.state
        ) {
          toast.error("Preencha todos os campos de endereço");
          return false;
        }
        return true;
      case "pagamento":
        if (paymentMethod === "cartao") {
          if (
            !formData.cardNumber ||
            !formData.cardName ||
            !formData.cardExpiry ||
            !formData.cardCvv
          ) {
            toast.error("Preencha os dados do cartão");
            return false;
          }
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep(step)) return;

    const steps: Step[] = ["dados", "endereco", "pagamento", "confirmacao"];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const steps: Step[] = ["dados", "endereco", "pagamento", "confirmacao"];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  };

  const handleFinishOrder = async () => {
    setIsLoading(true);

    // Simular processamento
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Gerar número do pedido
    // orderNumber será gerado no servidor

    clearCart();
    toast.success("Pedido realizado com sucesso!");

    // Redirecionar para página de sucesso (simulado)
    setIsLoading(false);
    setStep("confirmacao");
  };

  const steps = [
    { id: "dados", label: "Dados", icon: ShoppingBag },
    { id: "endereco", label: "Endereço", icon: MapPin },
    { id: "pagamento", label: "Pagamento", icon: CreditCard },
    { id: "confirmacao", label: "Confirmação", icon: Check },
  ];

  if (items.length === 0 && step !== "confirmacao") {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h1>
          <p className="text-muted-foreground mb-8">
            Adicione produtos ao seu carrinho para continuar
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
          href="/carrinho"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold">Checkout</h1>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center gap-2 md:gap-4 overflow-x-auto pb-2">
          {steps.map((s, index) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  step === s.id
                    ? "bg-primary text-primary-foreground"
                    : steps.indexOf(steps.find((st) => st.id === step)!) > index
                      ? "bg-green-100 text-green-700"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <s.icon className="h-4 w-4" />
                <span className="text-sm font-medium hidden sm:inline">
                  {s.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-8 h-0.5 mx-1 ${steps.indexOf(steps.find((st) => st.id === step)!) > index ? "bg-green-500" : "bg-muted"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2">
          {/* Step 1: Dados Pessoais */}
          {step === "dados" && (
            <Card>
              <CardHeader>
                <CardTitle>Dados Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome completo *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                      placeholder="João da Silva"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="joao@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="(85) 99999-9999"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cpf">CPF *</Label>
                    <Input
                      id="cpf"
                      value={formData.cpf}
                      onChange={(e) => updateFormData("cpf", e.target.value)}
                      placeholder="000.000.000-00"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={nextStep}>Continuar para Endereço</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Endereço */}
          {step === "endereco" && (
            <Card>
              <CardHeader>
                <CardTitle>Endereço de Entrega</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cep">CEP *</Label>
                    <div className="flex gap-2">
                      <Input
                        id="cep"
                        value={formData.cep}
                        onChange={(e) => updateFormData("cep", e.target.value)}
                        placeholder="00000-000"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCepSearch}
                      >
                        Buscar
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-4 gap-4">
                  <div className="space-y-2 md:col-span-3">
                    <Label htmlFor="street">Rua *</Label>
                    <Input
                      id="street"
                      value={formData.street}
                      onChange={(e) => updateFormData("street", e.target.value)}
                      placeholder="Rua das Flores"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="number">Número *</Label>
                    <Input
                      id="number"
                      value={formData.number}
                      onChange={(e) => updateFormData("number", e.target.value)}
                      placeholder="123"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      value={formData.complement}
                      onChange={(e) =>
                        updateFormData("complement", e.target.value)
                      }
                      placeholder="Apto 101"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="neighborhood">Bairro *</Label>
                    <Input
                      id="neighborhood"
                      value={formData.neighborhood}
                      onChange={(e) =>
                        updateFormData("neighborhood", e.target.value)
                      }
                      placeholder="Centro"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">Cidade *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => updateFormData("city", e.target.value)}
                      placeholder="Fortaleza"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">Estado *</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => updateFormData("state", e.target.value)}
                      placeholder="CE"
                      maxLength={2}
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={prevStep}>
                    Voltar
                  </Button>
                  <Button onClick={nextStep}>Continuar para Pagamento</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Pagamento */}
          {step === "pagamento" && (
            <Card>
              <CardHeader>
                <CardTitle>Forma de Pagamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  {/* PIX */}
                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === "pix" ? "border-primary bg-primary/5" : ""}`}
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="pix" id="pix" />
                      <Label
                        htmlFor="pix"
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <QrCode className="h-6 w-6 text-green-600" />
                        <div>
                          <p className="font-medium">PIX</p>
                          <p className="text-sm text-muted-foreground">
                            Aprovação instantânea • 5% de desconto
                          </p>
                        </div>
                        <span className="ml-auto font-semibold text-green-600">
                          {formatCurrency(total * 0.95)}
                        </span>
                      </Label>
                    </div>
                    {paymentMethod === "pix" && (
                      <div className="mt-4 p-4 bg-muted rounded-lg text-center">
                        <p className="text-sm text-muted-foreground mb-2">
                          O QR Code será gerado após confirmar o pedido
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Cartão de Crédito */}
                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === "cartao" ? "border-primary bg-primary/5" : ""}`}
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="cartao" id="cartao" />
                      <Label
                        htmlFor="cartao"
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <CreditCard className="h-6 w-6 text-blue-600" />
                        <div>
                          <p className="font-medium">Cartão de Crédito</p>
                          <p className="text-sm text-muted-foreground">
                            Parcele em até 12x sem juros
                          </p>
                        </div>
                        <span className="ml-auto font-semibold">
                          {formatCurrency(total)}
                        </span>
                      </Label>
                    </div>
                    {paymentMethod === "cartao" && (
                      <div className="mt-4 space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Número do Cartão</Label>
                          <Input
                            id="cardNumber"
                            value={formData.cardNumber}
                            onChange={(e) =>
                              updateFormData("cardNumber", e.target.value)
                            }
                            placeholder="0000 0000 0000 0000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cardName">Nome no Cartão</Label>
                          <Input
                            id="cardName"
                            value={formData.cardName}
                            onChange={(e) =>
                              updateFormData("cardName", e.target.value)
                            }
                            placeholder="JOÃO DA SILVA"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="cardExpiry">Validade</Label>
                            <Input
                              id="cardExpiry"
                              value={formData.cardExpiry}
                              onChange={(e) =>
                                updateFormData("cardExpiry", e.target.value)
                              }
                              placeholder="MM/AA"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardCvv">CVV</Label>
                            <Input
                              id="cardCvv"
                              type="password"
                              maxLength={4}
                              value={formData.cardCvv}
                              onChange={(e) =>
                                updateFormData("cardCvv", e.target.value)
                              }
                              placeholder="000"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="installments">Parcelas</Label>
                            <select
                              id="installments"
                              className="w-full h-10 px-3 rounded-md border bg-background"
                              value={formData.installments}
                              onChange={(e) =>
                                updateFormData("installments", e.target.value)
                              }
                            >
                              {[...Array(12)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>
                                  {i + 1}x de {formatCurrency(total / (i + 1))}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Boleto */}
                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === "boleto" ? "border-primary bg-primary/5" : ""}`}
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="boleto" id="boleto" />
                      <Label
                        htmlFor="boleto"
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <Barcode className="h-6 w-6 text-gray-600" />
                        <div>
                          <p className="font-medium">Boleto Bancário</p>
                          <p className="text-sm text-muted-foreground">
                            Aprovação em até 3 dias úteis
                          </p>
                        </div>
                        <span className="ml-auto font-semibold">
                          {formatCurrency(total)}
                        </span>
                      </Label>
                    </div>
                    {paymentMethod === "boleto" && (
                      <div className="mt-4 p-4 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          O boleto será gerado após confirmar o pedido. O prazo
                          de validade é de 3 dias úteis.
                        </p>
                      </div>
                    )}
                  </div>
                </RadioGroup>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={prevStep}>
                    Voltar
                  </Button>
                  <Button onClick={handleFinishOrder} disabled={isLoading}>
                    {isLoading ? "Processando..." : "Confirmar Pedido"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Confirmação */}
          {step === "confirmacao" && (
            <Card>
              <CardContent className="pt-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold mb-2">
                  Pedido Realizado com Sucesso!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Seu pedido foi recebido e está sendo processado.
                </p>
                <div className="bg-muted rounded-lg p-4 mb-6">
                  <p className="text-sm text-muted-foreground">
                    Número do Pedido
                  </p>
                  <p className="text-xl font-bold">{orderId}</p>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Enviamos um e-mail de confirmação para{" "}
                  <strong>{formData.email || "seu email"}</strong>
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/minha-conta/pedidos"
                    className={buttonVariants()}
                  >
                    Acompanhar Pedido
                  </Link>
                  <Link
                    href="/produtos"
                    className={buttonVariants({ variant: "outline" })}
                  >
                    Continuar Comprando
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary - Fixed */}
        {step !== "confirmacao" && (
          <div className="lg:col-span-1">
            <div className="sticky top-24 border rounded-lg p-6 space-y-6">
              <h2 className="text-lg font-semibold">Resumo do Pedido</h2>

              {/* Items */}
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                      {item.product.images?.[0]?.url ? (
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.variant?.size && `Tam: ${item.variant.size}`} •
                        Qtd: {item.quantity}
                      </p>
                      <p className="text-sm font-medium">
                        {formatCurrency(
                          (item.variant?.price || item.product.price) *
                            item.quantity,
                        )}
                      </p>
                    </div>
                  </div>
                ))}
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
                    <span className="text-muted-foreground">
                      Personalizações
                    </span>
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
                {paymentMethod === "pix" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Desconto PIX</span>
                    <span className="text-green-600">
                      -{formatCurrency(total * 0.05)}
                    </span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>
                    {formatCurrency(
                      paymentMethod === "pix" ? total * 0.95 : total,
                    )}
                  </span>
                </div>
              </div>

              {/* Shipping Address Preview */}
              {formData.street && (
                <>
                  <Separator />
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Entrega</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formData.street}, {formData.number}
                      {formData.complement && ` - ${formData.complement}`}
                      <br />
                      {formData.neighborhood} - {formData.city}/{formData.state}
                      <br />
                      CEP: {formData.cep}
                    </p>
                  </div>
                </>
              )}

              {/* Security */}
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" />
                Compra 100% segura
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
