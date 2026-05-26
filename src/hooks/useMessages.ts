import { useState, useEffect } from 'react';
import {
  fetchMessages,
  addMessageToSupabase,
  deleteMessageFromSupabase,
  markAsReadInSupabase,
  type Message as SupabaseMessage,
} from '@/lib/supabase';

export interface Message {
  id: string;
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  dataCriacao: string;
  lido: boolean;
}

const MESSAGES_KEY = 'admin_messages';
const SUPABASE_ENABLED = !!import.meta.env.VITE_SUPABASE_URL;

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [useSupabase, setUseSupabase] = useState(SUPABASE_ENABLED);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        if (useSupabase && SUPABASE_ENABLED) {
          const supabaseMessages = await fetchMessages();
          if (supabaseMessages.length > 0 || localStorage.getItem(MESSAGES_KEY) === null) {
            setMessages(
              supabaseMessages.map((msg) => ({
                id: msg.id || '',
                nome: msg.nome,
                email: msg.email,
                assunto: msg.assunto,
                mensagem: msg.mensagem,
                dataCriacao: msg.dataCriacao || new Date().toISOString(),
                lido: msg.lido || false,
              }))
            );
          } else {
            loadFromLocalStorage();
          }
        } else {
          loadFromLocalStorage();
        }
      } catch (error) {
        console.error('Erro ao carregar mensagens:', error);
        loadFromLocalStorage();
        setUseSupabase(false);
      } finally {
        setIsLoading(false);
      }
    };

    const loadFromLocalStorage = () => {
      try {
        const stored = localStorage.getItem(MESSAGES_KEY);
        setMessages(stored ? JSON.parse(stored) : []);
      } catch (error) {
        console.error('Erro ao carregar mensagens do localStorage:', error);
        setMessages([]);
      }
    };

    loadMessages();
  }, []);

  const saveToLocalStorage = (newMessages: Message[]) => {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(newMessages));
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
    }
  };

  const addMessage = async (message: Omit<Message, 'id' | 'dataCriacao' | 'lido'>) => {
    const newMessage: Message = {
      ...message,
      id: Math.random().toString(36).substring(7),
      dataCriacao: new Date().toISOString(),
      lido: false,
    };

    if (useSupabase && SUPABASE_ENABLED) {
      try {
        const result = await addMessageToSupabase(message);
        if (result) {
          const messageWithId: Message = {
            ...message,
            id: result.id || newMessage.id,
            dataCriacao: result.created_at || newMessage.dataCriacao,
            lido: result.lido || false,
          };
          const updated = [messageWithId, ...messages];
          setMessages(updated);
          saveToLocalStorage(updated);
          return messageWithId;
        }
      } catch (error) {
        console.error('Erro ao adicionar mensagem no Supabase:', error);
        setUseSupabase(false);
      }
    }

    const updated = [newMessage, ...messages];
    setMessages(updated);
    saveToLocalStorage(updated);
    return newMessage;
  };

  const markAsRead = async (id: string) => {
    const updated = messages.map((m) =>
      m.id === id ? { ...m, lido: true } : m
    );
    setMessages(updated);
    saveToLocalStorage(updated);

    if (useSupabase && SUPABASE_ENABLED) {
      try {
        await markAsReadInSupabase(id);
      } catch (error) {
        console.error('Erro ao marcar como lido no Supabase:', error);
      }
    }
  };

  const deleteMessage = async (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    saveToLocalStorage(updated);

    if (useSupabase && SUPABASE_ENABLED) {
      try {
        await deleteMessageFromSupabase(id);
      } catch (error) {
        console.error('Erro ao deletar mensagem no Supabase:', error);
      }
    }
  };

  return {
    messages,
    isLoading,
    addMessage,
    markAsRead,
    deleteMessage,
    isUsingSupabase: useSupabase && SUPABASE_ENABLED,
  };
}
