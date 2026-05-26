# 🔐 Configuração de Autenticação com Supabase Auth

A autenticação agora é feita diretamente pelo Supabase, em vez de credenciais mockadas.

## 📋 Pré-requisitos

- Projeto Supabase já criado
- Tabela de mensagens configurada (ver SUPABASE_SETUP.md)
- Variáveis de ambiente configuradas (.env.local)

## 🔧 Setup da Autenticação

### Passo 1: Habilitar Email/Password Provider

1. Acesse seu projeto no Supabase
2. Vá para **Authentication** > **Providers**
3. Ative **Email** (já deve estar ativado por padrão)
4. Clique em **Email** para configurar:
   - ✅ Enable Email Signup
   - ✅ Enable Confirmations (opcional, para produção)
   - Deixe as outras opções padrão

### Passo 2: Criar Usuário Admin

1. Vá para **Authentication** > **Users**
2. Clique em **Create new user**
3. Preencha:
   - **Email:** `admin@exemplo.com`
   - **Password:** Uma senha forte (ex: `Senha123!@#`)
   - ✅ Auto confirm user (para não precisar confirmar email)
   - ✅ Create user
4. **Copie o email e senha** - você vai precisar para fazer login

### Passo 3: Configurar CORS (se necessário)

Se receber erro de CORS:
1. Vá para **Settings** > **API**
2. Em **URL Configuration**, adicione seu domínio:
   - Desenvolvimento: `http://localhost:8080`
   - Produção: `https://seu-dominio.com`

### Passo 4: Verificar Variáveis de Ambiente

Certifique-se que seu `.env.local` tem:
```bash
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon
```

## 🚀 Como Acessar o Admin Agora

1. Acesse: `http://localhost:8080/admin/login`
2. Digite o email do usuário criado: `admin@exemplo.com`
3. Digite a senha: `Senha123!@#`
4. Clique em **Entrar**
5. Será redirecionado para `/admin` com as mensagens ✓

## 🔄 Como Funciona Agora

```
Usuário digita email + senha
       ↓
loginWithSupabase(email, password)
       ↓
supabase.auth.signInWithPassword({email, password})
       ↓
Supabase valida credenciais (backend)
       ↓
Se correto → Token gerado
Se errado → Erro retornado
       ↓
Token salvo em localStorage
       ↓
Redirecionado para /admin
```

## 👥 Criar Mais Usuários Admin

Para adicionar mais administradores:

1. **Via Supabase:**
   - Authentication > Users > Create new user
   - Email: novo-admin@exemplo.com
   - Password: senha-forte
   - Auto confirm: ✅

2. **Via API (avançado):**
   ```typescript
   const { data, error } = await supabase.auth.admin.createUser({
     email: 'novo@exemplo.com',
     password: 'senha-forte',
     email_confirm: true
   })
   ```

## 🔐 Segurança

✅ Senhas armazenadas no Supabase (criptografadas)
✅ Autenticação em servidor (não no frontend)
✅ Tokens JWT com expiração
✅ RLS protege dados do banco

## 🐛 Troubleshooting

### "Email ou senha incorretos"
- Verifique o email digitado
- Verifique se o usuário foi criado no Supabase
- Verifique se a senha está correta

### "Erro ao conectar ao servidor"
- Verifique conexão de internet
- Verifique se Supabase está online
- Verifique variáveis de ambiente

### "CORS Error"
- Adicione seu domínio em Settings > API
- Reinicie o servidor
- Teste em incógnito

### "Token expirado"
- Faça logout e login novamente
- Limpe localStorage: localStorage.clear()

## 📊 Ver Logs de Autenticação

No Supabase:
1. Vá para **Auth** > **Logs**
2. Veja todas as tentativas de login
3. Útil para debug

## 🔄 Recuperar Acesso

Se esqueceu a senha:

### Opção 1: Reset via Supabase
1. Vá para Authentication > Users
2. Selecione o usuário
3. Clique em "Reset password"
4. Crie nova senha

### Opção 2: Criar novo usuário
1. Authentication > Create new user
2. Use email e senha diferentes

## 📈 Próximos Passos (Recomendado)

1. **Email de Confirmação:**
   - Desative "Auto confirm user"
   - Configure SMTP para enviar emails

2. **Password Recovery:**
   - Implemente página de "Esqueci senha"
   - Use `supabase.auth.resetPasswordForEmail()`

3. **Auditoria:**
   - Monitor logs de autenticação
   - Configure alertas

## 📚 Referências

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Password Reset](https://supabase.com/docs/guides/auth/managing-user-sessions)
- [Email Templates](https://supabase.com/docs/guides/auth/email-templates)

---

**Autenticação agora é real e segura com Supabase! 🔒**
