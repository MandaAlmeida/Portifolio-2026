-- Setup SQL para Supabase - Connect Dreams
-- Copie e cole este script no SQL Editor do Supabase

-- ============================================================================
-- 1. Criar Tabela de Mensagens
-- ============================================================================

CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  assunto VARCHAR(255) DEFAULT '',
  mensagem TEXT NOT NULL,
  lido BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- 2. Criar Índices para Performance
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_messages_created_at
  ON messages(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_messages_email
  ON messages(email);

CREATE INDEX IF NOT EXISTS idx_messages_lido
  ON messages(lido);

-- ============================================================================
-- 3. Habilitar Row Level Security (RLS)
-- ============================================================================

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 4. Criar Policies de Segurança
-- ============================================================================

-- Policy: Qualquer pessoa (públicó) pode inserir mensagens
CREATE POLICY "public_insert_messages"
  ON messages
  FOR INSERT
  WITH CHECK (true);

-- Policy: Apenas usuários autenticados podem ler mensagens
CREATE POLICY "authenticated_select_messages"
  ON messages
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Policy: Apenas usuários autenticados podem atualizar
CREATE POLICY "authenticated_update_messages"
  ON messages
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Apenas usuários autenticados podem deletar
CREATE POLICY "authenticated_delete_messages"
  ON messages
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================================================
-- 5. Criar Trigger para Atualizar Updated_At
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_messages_updated_at BEFORE UPDATE
  ON messages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- 6. Criar Views Úteis (Opcional)
-- ============================================================================

-- View: Mensagens não lidas
CREATE OR REPLACE VIEW unread_messages AS
SELECT * FROM messages WHERE lido = FALSE ORDER BY created_at DESC;

-- View: Estatísticas
CREATE OR REPLACE VIEW message_stats AS
SELECT
  COUNT(*) as total_messages,
  COUNT(CASE WHEN lido = TRUE THEN 1 END) as read_messages,
  COUNT(CASE WHEN lido = FALSE THEN 1 END) as unread_messages,
  COUNT(DISTINCT email) as unique_senders
FROM messages;

-- ============================================================================
-- 7. Grants (Permissões)
-- ============================================================================

-- Permitir que role anon (público) insira
GRANT INSERT ON messages TO anon;

-- Permitir que role authenticated (autenticado) faça tudo
GRANT SELECT, UPDATE, DELETE ON messages TO authenticated;
GRANT SELECT ON unread_messages TO authenticated;
GRANT SELECT ON message_stats TO authenticated;

-- ============================================================================
-- ✅ SETUP COMPLETO!
-- ============================================================================
--
-- Próximas ações:
-- 1. Copie as credenciais (URL + Key) de Settings > API
-- 2. Crie arquivo .env.local com:
--    VITE_SUPABASE_URL=https://seu-projeto.supabase.co
--    VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
-- 3. Reinicie: npm run dev
-- 4. Envie uma mensagem de teste
-- 5. Verifique em "Table Editor" > "messages"
--
-- ============================================================================
