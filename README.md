# Feedback App

Aplicação de feedback desenvolvida com React, TypeScript e Firebase, seguindo princípios de Clean Architecture.

## 🚀 Início Rápido

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do Firebase

# Iniciar servidor de desenvolvimento
npm run dev

# Executar testes
npm test

# Build de produção
npm run build
```

## 📚 Documentação

- **[Quick Start](docs/QUICK_START.md)** - Guia rápido para começar a desenvolver
- **[Arquitetura](docs/ARCHITECTURE.md)** - Visão geral da arquitetura do projeto
- **[Instruções de Arquitetura](docs/ARCHITECTURE_INSTRUCTIONS.md)** - Diretrizes e regras de arquitetura
- **[Checklist de Arquitetura](docs/ARCHITECTURE_CHECKLIST.md)** - Lista de verificação para validação
- **[Challenge](docs/challenge.md)** - Descrição do desafio Frontend Mentor

## 🏗️ Stack Tecnológica

- **React 19** - Framework UI
- **TypeScript 5.7** - Tipagem estática
- **Vite** - Build tool
- **Firebase** - Backend (Firestore + Auth)
- **TanStack Query** - Gerenciamento de estado do servidor
- **Ant Design** - Biblioteca de componentes
- **React Hook Form + Zod** - Gerenciamento e validação de formulários
- **Vitest** - Framework de testes

## 🎯 Recursos

- ✅ Clean Architecture com Domain-Driven Design
- ✅ Autenticação com Firebase
- ✅ CRUD de Feedbacks
- ✅ Sistema de Upvotes
- ✅ Sistema de Comentários com Replies
- ✅ Validação de formulários
- ✅ Testes unitários
- ✅ TypeScript strict mode
- ✅ ESLint com regras customizadas

## 📁 Estrutura do Projeto

```
src/
├── domain/              # Entidades e interfaces (camada de domínio)
├── application/         # Casos de uso (lógica de negócio)
├── infrastructure/      # Implementações (Firebase, APIs)
├── features/            # Features da aplicação (UI)
├── hooks/               # React hooks customizados
├── contexts/            # Context API
├── components/          # Componentes compartilhados
└── types/               # Tipos e schemas
```

## 🔗 Links Úteis

- [Frontend Mentor Challenge](https://www.frontendmentor.io/challenges/product-feedback-app-wbvUYqjR6)
- [Color Palette](http://colormind.io/)

---

Desenvolvido como parte do desafio [Product Feedback App](https://www.frontendmentor.io/challenges/product-feedback-app-wbvUYqjR6) do Frontend Mentor.
