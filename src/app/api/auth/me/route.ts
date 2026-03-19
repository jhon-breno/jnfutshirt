import { NextResponse } from "next/server";

export async function GET() {
  // Esta rota seria usada para verificar sessão via cookie/JWT
  // Por enquanto, retorna não autenticado (a store usa localStorage)
  return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
}
