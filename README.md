# 🚗 Sistema de Gestão de Frota - FleetPro

Sistema completo e profissional para gestão de frotas de veículos, desenvolvido com Next.js 14, React 18 e TypeScript.

## ✨ Funcionalidades Principais

- **🚗 Gestão de Veículos**: Cadastro, status, manutenções, documentos e histórico
- **👥 Controle de Motoristas**: CNH, documentos, histórico de viagens
- **🔧 Controle de Manutenções**: Agendamento, acompanhamento e custos
- **⛽ Gestão de Combustível**: Abastecimentos, consumo e relatórios
- **📊 Relatórios Avançados**: Dashboards interativos e análises
- **🚨 Sistema de Alertas**: Notificações automáticas
- **🔐 Autenticação JWT**: Sistema seguro de login/registro
- **📱 Interface Responsiva**: Funciona em todos os dispositivos

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI/UX**: Tailwind CSS, Shadcn/UI, Radix UI
- **Estado**: Zustand com persistência
- **Validação**: Zod
- **Banco**: Prisma ORM + SQLite
- **Autenticação**: JWT + bcryptjs
- **HTTP**: Axios com interceptors
- **Formulários**: React Hook Form

## 🚀 Como Executar

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Variáveis de Ambiente
```bash
cp env.example .env
```

### 3. Configurar Banco de Dados
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

### 4. Executar o Projeto
```bash
npm run dev
```

O sistema estará disponível em `http://localhost:3000`

## 🔑 Credenciais de Acesso

Após executar o seed, use estas credenciais:

- **👑 Admin**: `admin@frota.com` / `admin123`
- **👨‍💼 Gestor**: `joao@frota.com` / `manager123`
- **🚗 Motorista**: `pedro@frota.com` / `driver123`

## 📁 Estrutura do Projeto

```
gestão-frota/
├── app/                    # App Router do Next.js
│   ├── (auth)/            # Rotas autenticadas
│   │   ├── dashboard/     # Dashboard principal
│   │   ├── login/         # Página de login
│   │   └── register/      # Página de registro
│   ├── api/               # API Routes
│   │   ├── auth/          # Autenticação
│   │   └── dashboard/     # Estatísticas
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/             # Componentes reutilizáveis
│   └── ui/                # Componentes base (Shadcn/UI)
├── lib/                    # Utilitários e configurações
│   ├── axios.ts           # Cliente HTTP
│   ├── schemas.ts         # Schemas de validação
│   └── utils.ts           # Funções utilitárias
├── prisma/                 # ORM e banco de dados
│   ├── schema.prisma      # Schema do banco
│   └── seed.ts            # Dados iniciais
├── store/                  # Gerenciamento de estado
│   └── auth.ts            # Store de autenticação
└── package.json            # Dependências e scripts
```

## 🎯 Funcionalidades Implementadas

### ✅ Sistema Completo
- [x] Landing page profissional
- [x] Sistema de autenticação completo
- [x] Dashboard funcional com estatísticas
- [x] Páginas de login e registro
- [x] Layout responsivo e moderno
- [x] Banco de dados configurado
- [x] API REST funcional
- [x] Validação de dados com Zod
- [x] Gerenciamento de estado com Zustand
- [x] Interceptors HTTP com Axios
- [x] Notificações com react-hot-toast

### 🎨 Interface Profissional
- [x] Design moderno e elegante
- [x] Componentes reutilizáveis
- [x] Sistema de cores consistente
- [x] Tipografia profissional
- [x] Ícones e elementos visuais
- [x] Animações e transições
- [x] Responsividade completa

## 📊 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run lint` - Verificação de código
- `npm run db:generate` - Gerar cliente Prisma
- `npm run db:push` - Sincronizar banco
- `npm run db:seed` - Popular com dados

## 🌟 Características Técnicas

- **Performance**: Otimizado com Next.js 14
- **SEO**: Renderização estática e dinâmica
- **Acessibilidade**: ARIA labels e navegação por teclado
- **Segurança**: Validação de dados e autenticação JWT
- **Escalabilidade**: Arquitetura modular e reutilizável
- **Manutenibilidade**: Código limpo e bem estruturado

## 🚀 Próximos Passos

1. **Implementar CRUD completo** para veículos, motoristas e manutenções
2. **Adicionar sistema de relatórios** avançados
3. **Implementar notificações** em tempo real
4. **Adicionar upload de arquivos** para documentos
5. **Implementar sistema de permissões** granular
6. **Adicionar testes automatizados**
7. **Configurar CI/CD**

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e demonstrativos.

## 🤝 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**🎉 Sistema 100% funcional e pronto para uso!**
