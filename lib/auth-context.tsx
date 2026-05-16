"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Usuarios simulados para el sistema
export const usuariosSimulados = [
  {
    id: "USR-001",
    email: "admin@logiexpress.com",
    password: "admin123",
    nombre: "Andrés Gary",
    rol: "Administrador",
  },
  {
    id: "USR-002",
    email: "operador@logiexpress.com",
    password: "operador123",
    nombre: "Aldair Gutiérrez",
    rol: "Operador",
  },
  {
    id: "USR-003",
    email: "supervisor@logiexpress.com",
    password: "supervisor123",
    nombre: "Andrés González",
    rol: "Supervisor",
  },
];

interface Usuario {
  id: string;
  email: string;
  nombre: string;
  rol: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay sesión guardada
    const sessionData = localStorage.getItem("logiexpress_session");
    if (sessionData) {
      try {
        const parsed = JSON.parse(sessionData);
        setUsuario(parsed);
      } catch {
        localStorage.removeItem("logiexpress_session");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simular delay de autenticación
    await new Promise((resolve) => setTimeout(resolve, 800));

    const usuarioEncontrado = usuariosSimulados.find(
      (u) => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      const usuarioData: Usuario = {
        id: usuarioEncontrado.id,
        email: usuarioEncontrado.email,
        nombre: usuarioEncontrado.nombre,
        rol: usuarioEncontrado.rol,
      };
      setUsuario(usuarioData);
      localStorage.setItem("logiexpress_session", JSON.stringify(usuarioData));
      return { success: true };
    }

    return { success: false, error: "Credenciales inválidas" };
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("logiexpress_session");
  };

  return (
    <AuthContext.Provider value={{ usuario, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}
