import { Send, ArrowRight, Linkedin, Github } from "lucide-react";
import { Section } from "@/components/Section";
import { useState, useEffect } from "react";
import { useMessages } from "@/hooks/useMessages";

export function Contato() {
  const { addMessage } = useMessages();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const endpoint =
        import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/YOUR_FORM_ID";
      const payload = new FormData();
      payload.append("name", formData.nome);
      payload.append("email", formData.email);
      payload.append("subject", formData.assunto);
      payload.append("message", formData.mensagem);

      const res = await fetch(endpoint, {
        method: "POST",
        body: payload,
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        addMessage(formData);
        setMessage("Mensagem enviada com sucesso! Em breve entraremos em contato.");
        setFormData({ nome: "", email: "", assunto: "", mensagem: "" });
      } else {
        const data = await res.json().catch(() => null);
        console.error("Formspree error:", data);
        setMessage("Erro ao enviar mensagem. Tente novamente.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Erro ao enviar mensagem. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 5000);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <Section
      id="contato"
      eyebrow="Vamos conversar"
      title={
        <>
          Bora construir <span className="text-gradient">algo juntos</span>?
        </>
      }
      subtitle="Aberta a freelas, oportunidades e colaborações. Respondo em até 24 horas."
    >
      <div className="grid lg:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-3 glass rounded-3xl p-8 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Nome</span>
              <input
                type="text"
                name="name"
                required
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm outline-none focus:border-[var(--violet)] transition disabled:opacity-50"
                placeholder="Seu nome"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Email</span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm outline-none focus:border-[var(--violet)] transition disabled:opacity-50"
                placeholder="voce@email.com"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Assunto</span>
            <input
              type="text"
              name="subject"
              value={formData.assunto}
              onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm outline-none focus:border-[var(--violet)] transition disabled:opacity-50"
              placeholder="Sobre o que é seu projeto?"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Mensagem
            </span>
            <textarea
              required
              name="message"
              rows={5}
              value={formData.mensagem}
              onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm outline-none focus:border-[var(--violet)] transition resize-none disabled:opacity-50"
              placeholder="Conte um pouco mais sobre a sua ideia..."
            />
          </label>

          {message && (
            <div
              className={`rounded-lg p-3 ${
                message.includes("sucesso")
                  ? "bg-green-500/10 border border-green-500/30 text-green-400"
                  : "bg-red-500/10 border border-red-500/30 text-red-400"
              }`}
            >
              <p className="text-sm">{message}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--neon)] text-[#06121a] px-7 py-3.5 text-sm font-semibold glow hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Enviando..." : "Enviar mensagem"} <Send className="h-4 w-4" />
          </button>
        </form>

        <div className="lg:col-span-2 space-y-4">
          <a
            href="https://www.linkedin.com/in/amanda-almeida-bab4541ab"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 glass rounded-2xl p-5 hover:border-[var(--neon)] transition"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[var(--cyan)]/30 to-[var(--violet)]/20 flex items-center justify-center">
              <Linkedin className="h-5 w-5 text-[var(--neon)]" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">LinkedIn</div>
              <div className="text-xs text-muted-foreground">Vamos conectar profissionalmente</div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition" />
          </a>
          <a
            href="https://github.com/MandaAlmeida"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 glass rounded-2xl p-5 hover:border-[var(--violet)] transition"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[var(--violet)]/30 to-[var(--cyan)]/20 flex items-center justify-center">
              <Github className="h-5 w-5 text-[var(--neon)]" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">GitHub</div>
              <div className="text-xs text-muted-foreground">@MandaAlmeida</div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition" />
          </a>
        </div>
      </div>
    </Section>
  );
}
