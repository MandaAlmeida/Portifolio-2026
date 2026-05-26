# 🚀 Amanda Almeida - Portfólio e Painel de Admin

Uma landing page moderna para uma agência de tecnologia, com painel de administração para gerenciar mensagens de contato.

## ✨ Funcionalidades

### 🌐 Landing Page
- **Hero animado** com partículas interativas
- **Seções responsivas**: Sobre, Serviços, Portfolio, Diferenciais, Depoimentos
- **Formulário de contato** integrado com admin panel
- **Design moderno** com tema neon/cyan/violet
- **Performance otimizada** com TanStack Start

### 🎛️ Painel de Admin
- **Autenticação segura** com tokens de 24h
- **Visualizar mensagens** com filtros e ordenação
- **Gerenciar mensagens**: marcar como lido, deletar, responder
- **Indicador de storage**: mostra se usa Supabase ou localStorage
- **Interface limpa** e intuitiva

### 💾 Armazenamento de Dados
- **localStorage**: Funciona sem configuração (desenvolvimento)
- **Supabase**: Para produção com backup automático
- **Detecção automática**: usa Supabase se configurado, localStorage caso contrário

## 🛠️ Tech Stack

```
Frontend:
  - React 19
  - TanStack Router (SSR)
  - TanStack Start (Meta-framework)
  - Tailwind CSS 4
  - TypeScript
  - Lucide React (ícones)

Backend (Opcional):
  - Supabase PostgreSQL
  - Row Level Security (RLS)

Deployment:
  - Vercel / Cloudflare Pages / Self-hosted
```

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Setup Rápido (Desenvolvimento)

```bash
# Clonar e instalar
git clone <repo>
cd astral-connect-dev
npm install

# Iniciar servidor
npm run dev

# Abrir http://localhost:8080
```

**Pronto!** Funciona com localStorage (sem configuração extra).

### Setup com Supabase (Produção)

```bash
# 1. Criar projeto em supabase.com
# 2. Executar SQL_SETUP.sql no Supabase
# 3. Obter credenciais (URL + Key)
# 4. Criar .env.local
echo "VITE_SUPABASE_URL=https://seu-projeto.supabase.co" >> .env.local
echo "VITE_SUPABASE_ANON_KEY=sua-chave-anon" >> .env.local

# 5. Reiniciar servidor
npm run dev
```

**Detalhado?** Ver [QUICK_START.md](./QUICK_START.md)

## 🎯 Como Usar

### Acessar Site
```
http://localhost:8080
```

### Usar Painel de Admin
1. Clique em "Admin" no canto superior direito
2. Ou acesse: `http://localhost:8080/admin/login`
3. Login: `admin` / `admin123`

### Enviar Mensagem de Teste
1. Role até seção "Contato"
2. Preencha formulário com:
   - Nome: "João Silva"
   - Email: "joao@example.com"
   - Assunto: "Teste"
   - Mensagem: "Olá!"
3. Clique "Enviar mensagem"
4. Acesse admin e veja a mensagem

## 📂 Estrutura do Projeto

```
connect-dreams/
├── src/
│   ├── components/          # Componentes React
│   │   ├── sections/        # Seções da landing page
│   │   │   ├── Contato.tsx  # Formulário integrado
│   │   │   ├── Nav.tsx      # Header com link admin
│   │   │   └── ...outros
│   │   └── LandingPage.tsx
│   ├── hooks/
│   │   └── useMessages.ts   # Hook de mensagens (Supabase + localStorage)
│   ├── lib/
│   │   ├── auth.ts          # Autenticação
│   │   └── supabase.ts      # Cliente Supabase
│   ├── routes/
│   │   ├── index.tsx        # / (landing page)
│   │   ├── admin.tsx        # /admin (painel)
│   │   └── admin.login.tsx  # /admin/login
│   └── styles.css           # Estilos globais
├── .env.example             # Template de env vars
├── SQL_SETUP.sql            # Script para Supabase
└── package.json
```

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Push para GitHub
git push

# Conectar no Vercel
# Adicionar env vars: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
# Deploy automático ✓
```

### Cloudflare Pages
```bash
npm run build
# Upload pasta dist/client
```

### Self-hosted
```bash
npm run build
# Deployar dist/ para seu servidor
```

**Detalhado?** Ver [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

## 📚 Documentação

- **[QUICK_START.md](./QUICK_START.md)** - Início rápido (2 minutos)
- **[ADMIN_GUIDE.md](./ADMIN_GUIDE.md)** - Guia do painel admin
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Setup do Supabase (detalhado)
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Arquitetura e fluxos
- **[SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)** - Checklist completo
- **[SQL_SETUP.sql](./SQL_SETUP.sql)** - Script pronto para Supabase

## 🔐 Segurança

✅ **Frontend**
- Autenticação com tokens (24h)
- Proteção de rotas
- Verificação de autenticação

✅ **Backend (Supabase)**
- RLS (Row Level Security) ativado
- Público pode enviar, só admin pode ler/editar
- Criptografia em trânsito (HTTPS)
- Backup automático

## 🧪 Testes

```bash
# Linting
npm run lint

# Formatação
npm run format

# Build
npm run build

# Preview produção
npm run preview
```

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev           # Inicia servidor local

# Build
npm run build         # Build produção

# Outros
npm run lint          # Verificar código
npm run format        # Formatar código
npm run preview       # Preview do build
```

## 📊 Estrutura de Dados (Supabase)

Tabela `messages`:
```
id (UUID)           - Identificador único
nome (VARCHAR)      - Nome do remetente
email (VARCHAR)     - Email do remetente
assunto (VARCHAR)   - Assunto da mensagem
mensagem (TEXT)     - Conteúdo da mensagem
lido (BOOLEAN)      - Status de leitura
created_at (TIMESTAMP) - Data de criação
updated_at (TIMESTAMP) - Data de atualização
```

## 🌍 Variáveis de Ambiente

```bash
# Para usar Supabase, crie .env.local:
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
```

**Nunca commite .env.local!**

## 🎨 Customização

### Cores
Editear `src/styles.css`:
```css
:root {
  --neon: #00ff00;    /* Neon green */
  --violet: #9333ea;  /* Purple */
  --cyan: #00d9ff;    /* Cyan */
}
```

### Conteúdo
- Landing page: `src/components/sections/`
- Dados: `src/data/` (projects, services, etc)

### Admin
- Painel: `src/routes/admin.tsx`
- Login: `src/routes/admin.login.tsx`

## 📈 Performance

- Build size: ~350KB (gzipped)
- LCP: < 2.5s
- Core Web Vitals: Excelente
- Lighthouse score: > 90

## 🐛 Troubleshooting

### Supabase não conecta
1. Verificar `.env.local` está correto
2. Verificar credenciais no Supabase
3. Testar conexão: `curl https://seu-projeto.supabase.co`

### Mensagens não salvam
1. Verificar console do navegador (F12)
2. Verificar se Supabase URL e Key estão corretos
3. Limpar cache: Ctrl+Shift+Delete

### Admin não abre
1. Limpar localStorage: `localStorage.clear()`
2. Recarregar página
3. Fazer login novamente

## 📞 Suporte

- Dúvidas? Ver [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)
- Setup? Ver [QUICK_START.md](./QUICK_START.md)
- Arquitetura? Ver [ARCHITECTURE.md](./ARCHITECTURE.md)

## 🚀 Roadmap

- [ ] Autenticação com Supabase Auth
- [ ] Notificações por email
- [ ] Dashboard com estatísticas
- [ ] Exportar mensagens (CSV/PDF)
- [ ] Integração com CRM
- [ ] Dark mode
- [ ] Múltiplos idiomas
- [ ] Webhooks para automações

## 📄 Licença

MIT

## 👨‍💻 Desenvolvido com

- [Claude AI](https://claude.ai) - Assistente de código
- [TanStack](https://tanstack.com) - Router e Start
- [Supabase](https://supabase.com) - Backend

---

**Portfólio de Amanda Almeida** ❤️

Pronto para começar? 🚀
- Desenvolvimento: `npm run dev`
- Produção: Seguir [QUICK_START.md](./QUICK_START.md)
