import { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Perguntas Frequentes | JN FutShirt",
  description:
    "Tire suas dúvidas sobre pedidos, entregas, trocas e muito mais.",
};

const faqCategories = [
  {
    title: "Pedidos e Pagamentos",
    questions: [
      {
        question: "Quais formas de pagamento são aceitas?",
        answer:
          "Aceitamos PIX (com 5% de desconto), cartão de crédito em até 12x sem juros (parcela mínima de R$ 30,00), cartão de débito e boleto bancário. Para cartões, trabalhamos com as principais bandeiras: Visa, Mastercard, Elo, American Express e Hipercard.",
      },
      {
        question: "Como acompanho meu pedido?",
        answer:
          "Após a confirmação do pagamento, você receberá um e-mail com o código de rastreamento. Você também pode acompanhar o status do pedido na área 'Minha Conta' em nosso site, ou através do site dos Correios/transportadora.",
      },
      {
        question: "Posso alterar ou cancelar meu pedido?",
        answer:
          "Sim, desde que o pedido ainda não tenha sido enviado. Entre em contato conosco o mais rápido possível através do WhatsApp ou e-mail. Após o envio, não é possível cancelar, mas você pode solicitar a devolução quando receber o produto.",
      },
      {
        question: "O pagamento no cartão é seguro?",
        answer:
          "Sim! Utilizamos as melhores tecnologias de segurança do mercado. Todos os dados são criptografados e processados por gateways de pagamento certificados (PCI DSS). Nunca armazenamos dados completos de cartão.",
      },
    ],
  },
  {
    title: "Entregas",
    questions: [
      {
        question: "Qual o prazo de entrega?",
        answer:
          "O prazo varia de acordo com a região e modalidade de frete escolhida. Em média: Capitais e regiões metropolitanas: 3 a 7 dias úteis. Interior: 7 a 15 dias úteis. Regiões Norte e Nordeste podem ter prazos maiores. O prazo começa a contar após a confirmação do pagamento.",
      },
      {
        question: "Vocês entregam em todo o Brasil?",
        answer:
          "Sim! Enviamos para todas as regiões do Brasil através dos Correios e transportadoras parceiras. O frete é calculado automaticamente no carrinho com base no seu CEP.",
      },
      {
        question: "Posso retirar na loja?",
        answer:
          "Atualmente somos uma loja 100% online e não oferecemos retirada presencial. Todos os pedidos são enviados pelos Correios ou transportadoras.",
      },
      {
        question: "E se eu não estiver em casa no momento da entrega?",
        answer:
          "O entregador fará até 3 tentativas de entrega. Caso não haja ninguém para receber, o pedido ficará disponível na agência dos Correios mais próxima por até 7 dias. Você também pode autorizar a entrega a um vizinho no momento da compra.",
      },
    ],
  },
  {
    title: "Produtos",
    questions: [
      {
        question: "As camisas são originais?",
        answer:
          "Trabalhamos com réplicas de alta qualidade (AAA+), que são muito similares às originais em termos de material, acabamento e estampa. Não vendemos produtos falsificados como originais. Nossos produtos têm excelente custo-benefício e durabilidade.",
      },
      {
        question: "Qual a diferença entre os modelos Jogador e Torcedor?",
        answer:
          "O modelo Torcedor tem um corte mais amplo e confortável, ideal para o dia a dia. O modelo Jogador tem corte mais justo (slim fit), similar ao usado pelos atletas em campo, com tecnologia de absorção de suor mais avançada.",
      },
      {
        question: "Como escolher o tamanho correto?",
        answer:
          "Cada produto possui uma tabela de medidas detalhada. Recomendamos medir uma camisa que você já tem e comparar com nossa tabela. Em caso de dúvida, nossa equipe está disponível no WhatsApp para ajudar na escolha do tamanho ideal.",
      },
      {
        question: "Posso personalizar a camisa com nome e número?",
        answer:
          "Sim! Oferecemos personalização para a maioria das camisas. Você pode adicionar nome, número e até patches de competições. O valor e prazo da personalização são informados na página do produto.",
      },
      {
        question: "As camisas encolhem após a lavagem?",
        answer:
          "Nossas camisas são pré-encolhidas durante a fabricação, então não devem encolher se lavadas corretamente. Recomendamos lavar à mão ou máquina em ciclo delicado, com água fria, e secar à sombra.",
      },
    ],
  },
  {
    title: "Trocas e Devoluções",
    questions: [
      {
        question: "Posso trocar minha camisa?",
        answer:
          "Sim! Aceitamos trocas em até 30 dias após o recebimento, desde que o produto esteja sem uso, com etiquetas e na embalagem original. O frete da primeira troca é por nossa conta.",
      },
      {
        question: "Como solicito uma troca ou devolução?",
        answer:
          "Entre em contato conosco pelo WhatsApp ou e-mail informando o número do pedido e o motivo da troca/devolução. Nossa equipe irá orientá-lo sobre os próximos passos e fornecer o código de postagem.",
      },
      {
        question: "E se o produto chegar com defeito?",
        answer:
          "Caso identifique algum defeito de fabricação, entre em contato imediatamente com fotos do problema. Faremos a troca sem custo adicional ou o reembolso integral, conforme sua preferência.",
      },
      {
        question: "Qual o prazo para reembolso?",
        answer:
          "Após recebermos o produto de volta e confirmarmos as condições, o reembolso é processado em até 7 dias úteis. Para pagamentos em cartão, o estorno pode levar até 2 faturas para aparecer, dependendo da operadora.",
      },
    ],
  },
  {
    title: "Conta e Privacidade",
    questions: [
      {
        question: "Preciso criar uma conta para comprar?",
        answer:
          "Não é obrigatório, mas recomendamos! Com uma conta você pode acompanhar pedidos, salvar endereços, ter acesso ao histórico de compras e receber ofertas exclusivas.",
      },
      {
        question: "Esqueci minha senha, o que faço?",
        answer:
          "Na página de login, clique em 'Esqueci minha senha' e informe seu e-mail cadastrado. Você receberá um link para criar uma nova senha. Se não receber o e-mail, verifique a caixa de spam.",
      },
      {
        question: "Meus dados estão seguros?",
        answer:
          "Sim! Levamos a privacidade muito a sério. Utilizamos criptografia SSL em todo o site, não compartilhamos seus dados com terceiros e seguimos todas as diretrizes da LGPD. Consulte nossa Política de Privacidade para mais detalhes.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <HelpCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
        <h1 className="text-4xl font-bold mb-4">Perguntas Frequentes</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Encontre respostas para as dúvidas mais comuns sobre nossa loja,
          produtos e serviços.
        </p>
      </div>

      {/* FAQ Categories */}
      <div className="max-w-4xl mx-auto space-y-8">
        {faqCategories.map((category) => (
          <Card key={category.title}>
            <CardHeader>
              <CardTitle>{category.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact CTA */}
      <div className="text-center mt-12 p-8 bg-muted rounded-xl">
        <h2 className="text-2xl font-bold mb-2">Não encontrou sua dúvida?</h2>
        <p className="text-muted-foreground mb-4">
          Nossa equipe está pronta para ajudar você!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contato"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Fale Conosco
          </a>
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
