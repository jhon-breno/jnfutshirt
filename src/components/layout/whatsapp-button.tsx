"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "5585999469423";
const DEFAULT_MESSAGE =
  "Olá! Vim do site JN FutShirt e gostaria de mais informações.";

interface WhatsAppButtonProps {
  message?: string;
}

export function WhatsAppButton({
  message = DEFAULT_MESSAGE,
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <Button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      size="icon"
    >
      <MessageCircle className="h-7 w-7 text-white" fill="white" />
      <span className="sr-only">Falar no WhatsApp</span>
    </Button>
  );
}
