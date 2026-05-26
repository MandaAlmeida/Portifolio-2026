import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface Message {
  id?: string;
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  dataCriacao?: string;
  lido?: boolean;
  created_at?: string;
}

export async function fetchMessages() {
  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erro ao buscar mensagens:', error);
      return [];
    }

    return (data || []).map((msg: any) => ({
      id: msg.id,
      nome: msg.nome,
      email: msg.email,
      assunto: msg.assunto,
      mensagem: msg.mensagem,
      dataCriacao: msg.created_at,
      lido: msg.lido || false,
    }));
  } catch (error) {
    console.error('Erro ao conectar ao Supabase:', error);
    return [];
  }
}

export async function addMessageToSupabase(message: Omit<Message, 'id' | 'dataCriacao'>) {
  try {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        nome: message.nome,
        email: message.email,
        assunto: message.assunto,
        mensagem: message.mensagem,
        lido: false,
      })
      .select();

    if (error) {
      console.error('Erro ao salvar mensagem:', error);
      return null;
    }

    return data?.[0] || null;
  } catch (error) {
    console.error('Erro ao adicionar mensagem:', error);
    return null;
  }
}

export async function deleteMessageFromSupabase(id: string) {
  try {
    const { error } = await supabase
      .from('messages')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao deletar mensagem:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Erro ao deletar mensagem:', error);
    return false;
  }
}

export async function markAsReadInSupabase(id: string) {
  try {
    const { error } = await supabase
      .from('messages')
      .update({ lido: true })
      .eq('id', id);

    if (error) {
      console.error('Erro ao marcar como lido:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Erro ao marcar como lido:', error);
    return false;
  }
}
