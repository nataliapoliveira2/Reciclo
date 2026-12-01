# Reciclo

Solução de educação ambiental e descarte correto de resíduos com apoio de tecnologias digitais e imersivas.

O Reciclo é um projeto de educação ambiental voltado à conscientização sobre os tipos, classificação e descarte correto de resíduos, com aplicação inicial no IFB Campus Brasília e foco principal nos estudantes do ensino médio.

## Arquitetura do Projeto

- **`front/`**: Aplicação SPA em Vue 3.5 (`<script setup>`), Composition API, Vue Router, composables (`useNoticias`, `useAuth`), camada de serviços HTTP (`httpClient`, `noticiasService`, `authService`) e views (`PortalNoticiasView`, `ApresentacaoAppView`).
- **`backend/`**: API REST em Node.js + Express com persistência em SQLite (`better-sqlite3`), autenticação administrativa via JWT (`jsonwebtoken` + `bcrypt`), middleware de autorização (`autenticarAdmin`) e script de seed idempotente (`src/db/seed.js`).

## Pré-requisitos

- **Node.js** (versão 20 LTS ou superior recomendada)
- **npm** (instalado junto com o Node.js)
- **Git** com acesso configurado ao repositório no GitLab

## Como Rodar o Projeto Localmente

### 1. Clonar o repositório

```bash
git clone https://gitlab.com/reciclo/reciclo.git
cd reciclo
```

### 2. Configurar e iniciar o Back-end (`backend/`)

```bash
cd backend
npm install
cp .env.example .env
```

Abra `backend/.env` e ajuste `JWT_SECRET` e as credenciais iniciais do admin, se desejar. Em seguida, popule o banco SQLite e suba a API:

```bash
npm run seed
npm run dev
```

A API ficará disponível em `http://localhost:3000` (`GET /api/health` para verificação rápida).

### 3. Configurar e iniciar o Front-end (`front/`)

Em um **novo terminal**, acesse a pasta `front/`:

```bash
cd front
npm install
cp .env.example .env
npm run dev
```

Acesse a aplicação no navegador no endereço exibido pelo Vite (padrão: `http://localhost:5173`).

### Credenciais Padrão do Seed (Desenvolvimento)

- **E-mail:** `admin@reciclo.ifb.edu.br`
- **Senha:** `Reciclo@2026` *(altere via `SEED_ADMIN_PASSWORD` no `.env` antes de usar em ambientes compartilhados)*

## Fluxo GitFlow Adotado

- **`main`**: Código estável e pronto para release/produção. Recebe merges apenas a partir de `develop` ou branches `release/*` e `hotfix/*`.
- **`develop`**: Branch principal de integração das funcionalidades em desenvolvimento.
- **`feature/<nome-da-feature>`**: Criada a partir de `develop` para novas funcionalidades ou refatorações; volta para `develop` via Merge Request / merge.
- **`release/<versao>`**: Criada a partir de `develop` (ex: `release/1.0.0`) para estabilização final e documentação; ao concluir, faz merge em `main` (com tag `v1.0.0`) e de volta em `develop`.
- **`hotfix/<correcao>`**: Criada a partir de `main` para correções urgentes; faz merge em `main` e `develop`.


## Colaboradores

* [Professora Simone Pinheiros](https://docs.gitlab.com/user/project/merge_requests/auto_merge/) | Product Owner
* [Maria Clara Barroso de Carvalho](https://linkedin.com/in/mariaclarab) | Desenvolvedora
* [Daniela Almeida](https://gitlab.com/danie-la-if/) | Desenvolvedora e Negociadora
* [Natália Oliveira](https://linkedin.com/in/nataliapdo) | Desenvolvedora e Suporte
* [Vínicius Henrique](https://docs.gitlab.com/user/project/merge_requests/approvals/) | Desenvolvedor e Design


## Licença
Projeto open source ainda estamos definindo uma licença.

## Status do projeto :construction:
Versão 2.0.0
