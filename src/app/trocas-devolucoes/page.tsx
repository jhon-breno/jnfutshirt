import { Metadata } from "next";
import {
  RefreshCw,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Trocas e Devoluções | JN FutShirt",
  description:
    "Conheça nossa política de trocas e devoluções. Satisfação garantida!",
};

const steps = [
  {
    step: 1,
    title: "Entre em Contato",
    description:
      "Envie uma mensagem pelo WhatsApp ou e-mail informando o número do pedido e o motivo da troca/devolução.",
  },
  {
    step: 2,
    title: "Aguarde Aprovação",
    description:
      "Nossa equipe analisará sua solicitação e enviará as instruções para envio do produto em até 24 horas.",
  },
  {
    step: 3,
    title: "Envie o Produto",
    description:
      "Embale o produto na embalagem original e poste nos Correios usando o código de postagem que enviaremos.",
  },
  {
    step: 4,
    title: "Receba sua Troca/Reembolso",
    description:
      "Após recebermos e verificarmos o produto, processaremos a troca ou reembolso em até 7 dias úteis.",
  },
];

export default function TrocasDevolucoes() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <RefreshCw className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl font-bold mb-4">Trocas e Devoluções</h1>
          <p className="text-xl text-muted-foreground">
            Sua satisfação é nossa prioridade! Conheça nossa política de trocas
            e devoluções.
          </p>
        </div>

        {/* Garantia */}
        <Card className="mb-8 border-green-200 bg-green-50 dark:bg-green-950/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-green-600 shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-2">
                  Garantia de 30 Dias
                </h3>
                <p className="text-green-700 dark:text-green-300">
                  Você tem até 30 dias após o recebimento para solicitar a troca
                  de qualquer produto, desde que esteja sem uso, com etiquetas e
                  na embalagem original. O frete da primeira troca é por nossa
                  conta!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quando trocar */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                Aceitamos Troca/Devolução
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                  <span>Tamanho incorreto ou não serviu</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                  <span>Produto diferente do pedido</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                  <span>Defeito de fabricação</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                  <span>Produto danificado no transporte</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                  <span>Arrependimento (até 7 dias - CDC)</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                Não Aceitamos Troca/Devolução
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-1 text-red-500 shrink-0" />
                  <span>Produto usado ou lavado</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-1 text-red-500 shrink-0" />
                  <span>Sem etiquetas originais</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-1 text-red-500 shrink-0" />
                  <span>Fora do prazo de 30 dias</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-1 text-red-500 shrink-0" />
                  <span>Danos causados pelo cliente</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-1 text-red-500 shrink-0" />
                  <span>Produtos personalizados (sem defeito)</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Passo a Passo */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Como Solicitar
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((item) => (
              <Card key={item.step}>
                <CardContent className="pt-6 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Informações Importantes */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Informações Importantes</h2>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Condições do Produto
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  Para que a troca ou devolução seja aceita, o produto deve
                  estar:
                </p>
                <ul className="list-disc pl-6 mt-2">
                  <li>Sem uso (não pode ter sido vestido/lavado)</li>
                  <li>Com todas as etiquetas originais</li>
                  <li>Na embalagem original (quando aplicável)</li>
                  <li>Sem odores (perfume, cigarro, etc.)</li>
                  <li>Sem manchas ou alterações</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Prazos
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <ul className="space-y-2">
                  <li>
                    <strong>Troca por tamanho/modelo:</strong> Até 30 dias após
                    recebimento
                  </li>
                  <li>
                    <strong>Direito de arrependimento:</strong> Até 7 dias após
                    recebimento (CDC Art. 49)
                  </li>
                  <li>
                    <strong>Defeito de fabricação:</strong> Até 90 dias após
                    recebimento
                  </li>
                  <li>
                    <strong>Processamento:</strong> 7 dias úteis após recebermos
                    o produto
                  </li>
                  <li>
                    <strong>Reembolso no cartão:</strong> Até 2 faturas após
                    processamento
                  </li>
                  <li>
                    <strong>Reembolso via PIX:</strong> Até 5 dias úteis após
                    processamento
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5" />
                  Frete de Troca/Devolução
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <ul className="space-y-2">
                  <li>
                    <strong>Primeira troca:</strong> Frete grátis (enviamos
                    código de postagem)
                  </li>
                  <li>
                    <strong>Segunda troca em diante:</strong> Frete por conta do
                    cliente
                  </li>
                  <li>
                    <strong>Defeito ou erro nosso:</strong> Sempre frete grátis
                  </li>
                  <li>
                    <strong>Arrependimento:</strong> Frete grátis (dentro dos 7
                    dias)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Aviso */}
        <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20 mb-8">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-8 w-8 text-yellow-600 shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-400 mb-2">
                  Atenção
                </h3>
                <p className="text-yellow-700 dark:text-yellow-300">
                  Nunca envie um produto para troca ou devolução sem antes
                  entrar em contato conosco e receber a autorização. Envios não
                  autorizados podem não ser aceitos e o produto será devolvido
                  ao remetente.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contato */}
        <div className="text-center p-8 bg-muted rounded-xl">
          <h2 className="text-2xl font-bold mb-2">Precisa de Ajuda?</h2>
          <p className="text-muted-foreground mb-4">
            Nossa equipe está pronta para ajudar com sua troca ou devolução.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma troca."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white hover:bg-green-700"
            >
              WhatsApp
            </a>
            <a
              href="mailto:trocas@jnfutshirt.com.br"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            >
              trocas@jnfutshirt.com.br
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
