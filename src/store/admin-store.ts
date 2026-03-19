import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Admin {
  id: string;
  email: string;
  name: string;
  role: "ADMIN" | "SUPER_ADMIN";
}

interface AdminAuthStore {
  admin: Admin | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// Credenciais de admin(mock - em produção usar banco de dados)
const ADMIN_CREDENTIALS = [
  {
    id: "admin-1",
    email: "admin@jnfutshirt.com",
    password: "admin123",
    name: "Administrador",
    role: "SUPER_ADMIN" as const,
  },
];

export const useAdminStore = create<AdminAuthStore>()(
  persist(
    (set) => ({
      admin: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        const adminUser = ADMIN_CREDENTIALS.find(
          (a) => a.email === email && a.password === password,
        );

        if (adminUser) {
          const { password: _, ...adminWithoutPassword } = adminUser;
          set({
            admin: adminWithoutPassword,
            isAuthenticated: true,
          });
          return true;
        }

        return false;
      },

      logout: () => {
        set({
          admin: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "jnfutshirt-admin",
    },
  ),
);
