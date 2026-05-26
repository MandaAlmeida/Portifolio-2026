import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LogIn, ArrowLeft } from "lucide-react";
import { getToken, loginWithSupabase } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Admin Login — Amanda Almeida" },
      {
        name: "description",
        content: "Acesso restrito à área administrativa",
      },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getToken()) {
      navigate({ to: "/admin", replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await loginWithSupabase(email, password);

      if (!result.success) {
        setError(result.error || "Erro ao fazer login");
        setLoading(false);
        return;
      }

      navigate({ to: "/admin", replace: true });
    } catch (err) {
      setError("Erro ao fazer login. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen from-background via-background to-background flex items-center justify-center p-4">
      <button
        onClick={() => navigate({ to: "/" })}
        className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </button>

      <div className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 space-y-6">
          <div className="flex flex-col items-center gap-3">
            <div className="h-12 w-12 rounded-2xl flex items-center justify-center">
              <LogIn className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Painel de Admin</h1>
            <p className="text-sm text-muted-foreground">Acesso restrito</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm outline-none transition disabled:opacity-50"
                placeholder="admin@exemplo.com"
                disabled={loading}
              />
            </label>

            <label className="block">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Senha</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2 w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm outline-none transition disabled:opacity-50"
                placeholder="Sua senha"
                disabled={loading}
              />
            </label>

            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-3">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full text-[#ffffff] px-7 py-3.5 text-sm font-semibold glow hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Entrando..." : "Entrar"}
              <LogIn className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
