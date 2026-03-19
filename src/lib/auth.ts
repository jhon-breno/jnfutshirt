import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "E-mail", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        // TODO: Implementar validação com banco de dados
        // Por enquanto, aceita qualquer email/senha para teste
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Simular usuário para desenvolvimento
        // Em produção, buscar do banco de dados
        return {
          id: "1",
          name: "Usuário Teste",
          email: credentials.email,
          image: null,
          role: "CUSTOMER",
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      // Primeira vez que o usuário faz login
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role || "CUSTOMER";
      }
      // Se login com Google, armazenar provider
      if (account) {
        token.provider = account.provider;
      }
      return token;
    },
    async session({ session, token }) {
      // Passar dados do token para a sessão
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
    async signIn({ account }) {
      // Permitir login com Google
      if (account?.provider === "google") {
        // TODO: Criar ou atualizar usuário no banco de dados
        return true;
      }
      // Permitir login com credenciais
      if (account?.provider === "credentials") {
        return true;
      }
      return true;
    },
  },
  pages: {
    signIn: "/entrar",
    error: "/entrar",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 dias
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
};
