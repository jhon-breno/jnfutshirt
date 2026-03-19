import { Truck, Shield, RefreshCw, CreditCard } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Frete Grátis",
    description: "Para compras acima de R$ 299",
  },
  {
    icon: Shield,
    title: "Compra Segura",
    description: "Seus dados protegidos",
  },
  {
    icon: RefreshCw,
    title: "Troca Fácil",
    description: "30 dias para trocar",
  },
  {
    icon: CreditCard,
    title: "Parcele em 12x",
    description: "Sem juros no cartão",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-8 border-y bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center md:items-start gap-3 text-center md:text-left"
            >
              <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">
                  {benefit.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
