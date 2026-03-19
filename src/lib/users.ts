import { User } from "@/types";

// Armazenamento em memória para desenvolvimento
// Em produção, usar banco de dados (Prisma, MongoDB, etc.)
interface StoredUser extends User {
  password: string;
}

// Simular banco de dados em memória
const users: Map<string, StoredUser> = new Map();

// Helper para remover senha do objeto de usuário
function excludePassword(user: StoredUser): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return users.get(email.toLowerCase());
}

export function createUser(data: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): User {
  const email = data.email.toLowerCase();

  if (users.has(email)) {
    throw new Error("E-mail já cadastrado");
  }

  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: data.name,
    email: email,
    phone: data.phone,
    password: data.password, // Em produção, usar hash (bcrypt)
    role: "CUSTOMER",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  users.set(email, user);

  // Retornar sem a senha
  return excludePassword(user);
}

export function validateUser(email: string, password: string): User | null {
  const user = findUserByEmail(email);

  if (!user) {
    return null;
  }

  // Em produção, usar bcrypt.compare
  if (user.password !== password) {
    return null;
  }

  return excludePassword(user);
}

export function getUserById(id: string): User | null {
  for (const user of users.values()) {
    if (user.id === id) {
      return excludePassword(user);
    }
  }
  return null;
}

// Criar usuário de teste
createUser({
  name: "Usuário Teste",
  email: "teste@teste.com",
  password: "123456",
  phone: "(11) 99999-9999",
});
