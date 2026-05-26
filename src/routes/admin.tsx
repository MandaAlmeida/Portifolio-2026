import { useEffect, useState } from "react";
import { Message } from "@/hooks/useMessages";
import { useMessages } from "@/hooks/useMessages";
import { LogOut, Mail, Trash2, Check, Clock } from "lucide-react";
import { isAuthenticatedWithSupabase, logoutFromSupabase, getToken } from "@/lib/auth";

interface AdminPanelProps {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  const { messages, isLoading, markAsRead, deleteMessage, isUsingSupabase } = useMessages();
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const checkAuth = async () => {
      const token = getToken();
      if (!token) {
        if (!cancelled) {
          setIsChecking(false);
          setIsAuthed(false);
          onLogout();
        }
        return;
      }

      setIsChecking(true);

      const authenticated = await isAuthenticatedWithSupabase();
      if (cancelled) {
        return;
      }

      if (!authenticated) {
        await logoutFromSupabase();
        setIsChecking(false);
        setIsAuthed(false);
        onLogout();
        return;
      }

      setIsAuthed(true);
      setIsChecking(false);
    };

    checkAuth();

    return () => {
      cancelled = true;
    };
  }, [onLogout]);

  if (isChecking) {
    return (
      <div className="min-h-screen bg-linear-to-br from-background via-background to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-neon border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Verificando autenticação...</p>
        </div>
      </div>
    );
  }

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-linear-to-br from-background via-background to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-neon border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Redirecionando para o login...</p>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logoutFromSupabase();
    onLogout();
  };

  const handleDelete = (id: string) => {
    if (!confirm("Tem certeza que deseja deletar esta mensagem?")) {
      return;
    }

    deleteMessage(id);
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  const handleSelectMessage = (message: Message) => {
    setSelectedMessage(message);
    if (!message.lido) {
      markAsRead(message.id);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-background via-background to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-neon border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando mensagens...</p>
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter((m) => !m.lido).length;

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-background">
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Mail className="h-6 w-6 text-neon" />
              Mensagens de Contato
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <p className="text-sm text-muted-foreground">
                {messages.length} mensagem{messages.length !== 1 ? "s" : ""}
                {unreadCount > 0 && ` • ${unreadCount} não lida${unreadCount !== 1 ? "s" : ""}`}
              </p>
              <div
                className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                  isUsingSupabase
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/30"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                }`}
              >
                <div className="h-1.5 w-1.5 rounded-full bg-current" />
                {isUsingSupabase ? "Supabase" : "localStorage"}
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:border-neon transition"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-3 max-h-screen overflow-y-auto">
            {messages.length === 0 ? (
              <div className="glass rounded-2xl p-6 text-center">
                <Mail className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhuma mensagem ainda</p>
              </div>
            ) : (
              messages
                .slice()
                .reverse()
                .map((message) => (
                  <button
                    key={message.id}
                    onClick={() => handleSelectMessage(message)}
                    className={`w-full text-left glass rounded-2xl p-4 transition hover:border-neon ${
                      selectedMessage?.id === message.id ? "border-neon bg-(--neon)/5" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground truncate">{message.nome}</h3>
                          {!message.lido && (
                            <div className="h-2 w-2 rounded-full bg-neon shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{message.email}</p>
                        <p className="text-sm text-foreground/70 mt-2 line-clamp-2">
                          {message.assunto || message.mensagem}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(message.dataCriacao).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                  </button>
                ))
            )}
          </div>

          <div className="lg:col-span-2">
            {selectedMessage ? (
              <div className="glass rounded-3xl p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{selectedMessage.nome}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{selectedMessage.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedMessage.lido ? (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Check className="h-4 w-4 text-green-400" />
                        Lido
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-xs text-neon">
                        <Clock className="h-4 w-4" />
                        Não lido
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Assunto
                  </p>
                  <p className="text-foreground font-medium">
                    {selectedMessage.assunto || "Sem assunto"}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Mensagem
                  </p>
                  <p className="text-foreground/80 whitespace-pre-wrap">
                    {selectedMessage.mensagem}
                  </p>
                </div>

                <div className="border-t border-border pt-4 text-xs text-muted-foreground">
                  Recebido em: {new Date(selectedMessage.dataCriacao).toLocaleString("pt-BR")}
                </div>

                <div className="border-t border-border pt-4 flex gap-3">
                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 hover:border-red-500/60 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                    Deletar
                  </button>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-neon text-[#06121a] px-4 py-2 text-sm font-medium hover:scale-[1.02] transition"
                  >
                    <Mail className="h-4 w-4" />
                    Responder
                  </a>
                </div>
              </div>
            ) : (
              <div className="glass rounded-3xl p-8 flex items-center justify-center min-h-96">
                <div className="text-center">
                  <Mail className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">Selecione uma mensagem para visualizar</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
