# Arquitetura - Amanda Almeida

## 📊 Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USUARIO FINAL                                 │
└────────────────────────┬──────────────────────────────────────────────┘
                         │
                ┌────────▼────────┐
                │  Landing Page   │
                │                 │
                │ • Seções        │
                │ • Formulário    │
                │ • Contato       │
                └────────┬────────┘
                         │
                    ┌────▼────┐
                    │ Envia   │
                    │ Mensagem│
                    └────┬────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        │     ┌──────────▼─────────┐      │
        │     │  useMessages Hook  │      │
        │     │                    │      │
        │     │ ✓ addMessage()     │      │
        │     │ ✓ markAsRead()     │      │
        │     │ ✓ deleteMessage()  │      │
        │     └────┬────────┬──────┘      │
        │          │        │             │
   ┌────▼──────┐  │        │  ┌──────────▼─────┐
   │localStorage│  │        │  │ Supabase API   │
   │            │  │        │  │                │
   │ Fallback   │  │        │  │ • Mensagens    │
   │ Local      │  │        │  │ • Autenticação │
   │            │  │        │  │ • RLS          │
   └────────────┘  │        │  └────────────────┘
                   │        │
        ┌──────────▼───────▼────────┐
        │  Admin Panel (/admin)      │
        │                            │
        │ • Lista de Mensagens      │
        │ • Ver Detalhes            │
        │ • Marcar como Lido        │
        │ • Deletar                 │
        │ • Responder por Email     │
        └────────────────────────────┘
```

## 🔄 Fluxo de Dados

### 1️⃣ Enviar Mensagem

```
Usuario → Formulário (Contato.tsx)
           ↓
         useMessages().addMessage()
           ↓
         ┌─────────────────────┐
         │ Supabase Config OK? │
         └──────┬──────────────┘
                │
         ┌──────┴──────┐
         │             │
         ▼ SIM        ▼ NÃO
    Supabase     localStorage
    Database     (fallback)
         │             │
         └──────┬──────┘
                ▼
         Mensagem Salva
                ▼
         Admin pode ver
```

### 2️⃣ Visualizar Mensagem

```
Admin → /admin/login
         ↓
       Login (admin/admin123)
         ↓
       Token armazenado
         ↓
       /admin (protegido)
         ↓
    useMessages()
         ↓
    ┌─────────────────────┐
    │ Carregar Mensagens  │
    └──────┬──────────────┘
           │
    ┌──────┴──────┐
    │             │
    ▼ SIM        ▼ NÃO
  Supabase  localStorage
           │
           ▼
    Listar Mensagens
           │
           ▼
    Selecionar para ver
    detalhes completos
```

## 📁 Estrutura de Pastas

```
src/
├── components/
│   ├── sections/
│   │   ├── Contato.tsx          # Formulário de contato (usa useMessages)
│   │   ├── Nav.tsx              # Header com link para admin
│   │   ├── Hero.tsx             # Seção hero
│   │   ├── Portfolio.tsx        # Portfólio
│   │   └── ...outras seções
│   ├── LandingPage.tsx          # Composição da landing page
│   └── ParticleField.tsx        # Animação de fundo
│
├── hooks/
│   └── useMessages.ts           # Hook para gerenciar mensagens
│                                  (Supabase + localStorage fallback)
│
├── lib/
│   ├── auth.ts                  # Autenticação (tokens)
│   └── supabase.ts              # Cliente Supabase e funções
│
├── routes/
│   ├── __root.tsx               # Root layout
│   ├── index.tsx                # Landing page /
│   ├── admin.login.tsx          # Login /admin/login
│   └── admin.tsx                # Painel /admin
│
├── data/
│   ├── projects.ts              # Dados de projetos
│   ├── services.ts              # Dados de serviços
│   └── ...outros dados estáticos
│
├── router.tsx                   # Configuração do router
└── styles.css                   # Estilos globais
```

## 🔐 Fluxo de Autenticação

```
┌──────────────────┐
│ Usuário Visita   │
│ /admin/login     │
└────────┬─────────┘
         │
         ▼
    ┌────────────────────┐
    │ Formulário de Login│
    │ (admin/admin123)   │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ login() function   │
    │ (auth.ts)          │
    └────────┬───────────┘
             │
         ┌───┴───┐
         │       │
         ▼       ▼
      VÁLIDO  INVÁLIDO
        │       │
        │       ▼
        │    Erro na UI
        │
        ▼
    ┌────────────────────┐
    │ Cria Token         │
    │ (base64 encoded)   │
    │ Validade: 24h      │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Salva em           │
    │ localStorage       │
    │ (admin_token)      │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Redireciona para   │
    │ /admin             │
    └────────────────────┘
```

## 📊 Estrutura do Banco de Dados (Supabase)

### Tabela: `messages`

```sql
Column       | Type      | Descrição
─────────────┼───────────┼──────────────────────
id           | UUID      | Chave primária
nome         | VARCHAR   | Nome do remetente
email        | VARCHAR   | Email do remetente
assunto      | VARCHAR   | Assunto da mensagem
mensagem     | TEXT      | Conteúdo da mensagem
lido         | BOOLEAN   | Status de leitura
created_at   | TIMESTAMP | Data de criação
```

### Políticas RLS (Row Level Security)

```sql
INSERT
├─ Qualquer um pode inserir (público)
└─ Qualquer um pode enviar mensagem

SELECT
├─ auth.role() = 'authenticated'
└─ Apenas usuários logados podem ler

UPDATE
├─ auth.role() = 'authenticated'
└─ Apenas usuários logados podem atualizar

DELETE
├─ auth.role() = 'authenticated'
└─ Apenas usuários logados podem deletar
```

## 🔄 Sincronização com Supabase

```
App (Client)              Supabase (Server)
     │                           │
     │ POST /messages            │
     ├──────────────────────────▶│
     │                           │ INSERT
     │                           │ into messages
     │                           │
     │ ◀──────────────────────────┤
     │    200 + data             │
     │                           │
  State Update                   │
  (local + cache)                │
```

## 🛡️ Segurança

### Frontend
- ✅ Token armazenado em localStorage
- ✅ Verificação de autenticação em rotas
- ✅ Redirecionamento automático se não autenticado
- ✅ Token expira após 24h

### Backend (Supabase)
- ✅ RLS ativado por padrão
- ✅ Chaves públicas e privadas separadas
- ✅ Autenticação JWT (opcional)
- ✅ Criptografia em trânsito (HTTPS)

## 🚀 Performance

### Otimizações

1. **localStorage Fallback**
   - Funciona offline
   - Carregamento instantâneo
   - Sincroniza quando online

2. **Lazy Loading**
   - Componentes carregados sob demanda
   - Code splitting automático
   - SSR com TanStack Start

3. **Índices no Banco**
   - `created_at DESC` para ordenação rápida
   - `email` para busca por remetente
   - Melhora performance de queries

## 🔄 Fluxo de Dados Completo

```
1. Usuário acessa /
   ↓
2. LandingPage carrega com todas as seções
   ↓
3. Usuário preenche formulário de contato
   ↓
4. Clica em "Enviar mensagem"
   ↓
5. useMessages.addMessage() é chamado
   ↓
6. ┌─────────────────────┐
   │ Supabase Disponível? │
   └──────┬──────────────┘
          │
      ┌───┴───┐
      │       │
      ▼ SIM   ▼ NÃO
    Supab  Storage
   base      │
      │      │
      └──┬───┘
         ▼
    Estado Atualizado
         ↓
    Usuário vê confirmação
         ↓
7. Admin acessa /admin/login
   ↓
8. Faz login com credenciais
   ↓
9. Token criado e armazenado
   ↓
10. Redirecionado para /admin
    ↓
11. useMessages() carrega mensagens
    ↓
12. ┌──────────────────┐
    │ Carregar de      │
    │ Supabase ou DB   │
    │ Local?           │
    └────┬─────────────┘
         │
    ┌────┴────┐
    │          │
    ▼ SIM      ▼ NÃO
  Supab   Local
  base    Storage
    │          │
    └─────┬────┘
          ▼
    Lista exibida
         ↓
13. Admin clica em mensagem
    ↓
14. Detalhes exibidos
    ↓
15. Admin pode:
    ├─ Marcar como lido
    ├─ Deletar
    └─ Responder por email
```

## 📈 Escalabilidade

### Desenvolvimento
- localStorage: Perfeito para testes
- localhost: Rápido e sem dependências

### Produção
- Supabase: Escalável automaticamente
- Cloud: Backup automático
- Segurança: Gerenciada pela plataforma

### Crescimento Futuro
- Agregar mais tabelas (logs, analytics)
- Autenticação com OAuth
- Webhooks para integrações
- Cloud Functions para lógica backend

## 🔗 Integrações Possíveis

```
Connect Dreams
     │
     ├─▶ Supabase
     │    ├─ Database
     │    ├─ Authentication
     │    └─ Storage (files)
     │
     ├─▶ Email Service
     │    ├─ SendGrid
     │    ├─ Mailgun
     │    └─ Resend
     │
     ├─▶ CRM
     │    ├─ Pipedrive
     │    ├─ HubSpot
     │    └─ Zoho
     │
     └─▶ Analytics
          ├─ Google Analytics
          ├─ Segment
          └─ Mixpanel
```

---

**Documentação técnica completa do portfólio de Amanda Almeida** 📚
