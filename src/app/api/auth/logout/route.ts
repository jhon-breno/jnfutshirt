import { NextResponse } from "next/server";

export async function POST() {
  // Em uma implementação real, invalidar sessão/token
  return NextResponse.json({ message: "Logout realizado com sucesso" });
}
