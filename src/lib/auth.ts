import { supabase } from "./supabase";

const AUTH_TOKEN_KEY = "admin_token";

export async function loginWithSupabase(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (data.session) {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(AUTH_TOKEN_KEY, data.session.access_token);
      }
      await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });
      return { success: true, user: data.user };
    }

    return { success: false, error: "Erro ao fazer login" };
  } catch (error) {
    console.error("Erro na autenticação:", error);
    return { success: false, error: "Erro ao conectar ao servidor" };
  }
}

export async function logoutFromSupabase(): Promise<void> {
  try {
    await supabase.auth.signOut();
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch (error) {
    console.error("Erro ao fazer logout:", error);
  }
}

export function getToken(): string | null {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export async function isAuthenticatedWithSupabase(): Promise<boolean> {
  try {
    const token = getToken();
    if (!token) return false;

    const {
      data: { user },
    } = await supabase.auth.getUser(token);

    return !!user;
  } catch (error) {
    console.error("Erro ao verificar autenticação:", error);
    return false;
  }
}

export function isAuthenticatedSync(): boolean {
  const token = getToken();
  return !!token;
}
