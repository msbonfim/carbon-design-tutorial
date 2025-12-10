# Documentação Completa - Sistema Carbon Design

## Índice
1. [Visão Geral](#visão-geral)
2. [Arquitetura do Sistema](#arquitetura-do-sistema)
3. [Estrutura de Diretórios](#estrutura-de-diretórios)
4. [Componentes Principais](#componentes-principais)
5. [Fluxo de Dados](#fluxo-de-dados)
6. [Integração com APIs](#integração-com-apis)
7. [Sistema de Grid e Layout](#sistema-de-grid-e-layout)
8. [Temas e Estilização](#temas-e-estilização)
9. [Configurações](#configurações)
10. [Funcionamento Detalhado](#funcionamento-detalhado)

---

## Visão Geral

Este sistema é uma aplicação web construída com **Next.js 13** utilizando o **App Router** e integrada com o **IBM Carbon Design System**. O projeto demonstra como criar uma interface moderna e acessível usando componentes React do Carbon, incluindo uma página de repositórios que busca dados da API do GitHub.

### Tecnologias Principais
- **Next.js 13.4.9** - Framework React com App Router
- **React 18.2.0** - Biblioteca de interface
- **Carbon Design System (@carbon/react)** - Sistema de design IBM
- **Octokit (@octokit/core)** - Cliente para API do GitHub
- **Sass** - Pré-processador CSS

---

## Arquitetura do Sistema

### Estrutura de Alto Nível

```
┌─────────────────────────────────────────┐
│         RootLayout (layout.js)          │
│  ┌───────────────────────────────────┐  │
│  │      Providers (providers.js)     │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │   TutorialHeader Component  │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │      Content (children)     │  │  │
│  │  │  - Landing Page (/)         │  │  │
│  │  │  - Repos Page (/repos)      │  │  │
│  │  └─────────────────────────────┘  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Fluxo de Renderização

1. **Next.js** carrega o `RootLayout` (`src/app/layout.js`)
2. O layout importa os estilos globais (`globals.scss`)
3. O layout renderiza o componente `Providers`
4. O `Providers` aplica o tema Carbon e renderiza o `TutorialHeader`
5. O conteúdo da página específica é renderizado dentro de `<Content>`

---

## Estrutura de Diretórios

```
carbonDesign/
├── src/
│   ├── app/                          # App Router do Next.js
│   │   ├── layout.js                 # Layout raiz da aplicação
│   │   ├── page.js                   # Página inicial (redireciona para home)
│   │   ├── providers.js              # Provider de tema e layout
│   │   ├── globals.scss              # Estilos globais
│   │   ├── home/                     # Página inicial (Landing Page)
│   │   │   ├── page.js               # Componente LandingPage
│   │   │   ├── _landing-page.scss    # Estilos da landing page
│   │   │   ├── _overrides.scss       # Overrides de estilos
│   │   │   └── mixins.scss           # Mixins Sass
│   │   └── repos/                    # Página de repositórios
│   │       ├── page.js               # Componente RepoPage
│   │       ├── _repo-page.scss       # Estilos da página de repos
│   │       └── RepoTable2.js         # Componente alternativo de tabela
│   └── Components/                   # Componentes reutilizáveis
│       ├── RepoTable.js              # Componente principal de tabela
│       └── TutorialHeader/           # Cabeçalho da aplicação
│           ├── TutorialHeader.js     # Componente do header
│           └── _tutorial-header.scss # Estilos do header
├── public/                           # Arquivos estáticos
├── jsconfig.json                     # Configuração de paths
├── next.config.js                    # Configuração do Next.js
└── package.json                      # Dependências do projeto
```

---

## Componentes Principais

### 1. RootLayout (`src/app/layout.js`)

**Função**: Define a estrutura HTML base e metadados da aplicação.

```1:17:src/app/layout.js
import './globals.scss';
import { Providers } from './providers';

export const metadata = {
  title: 'Carbon + Next13',
  description: 'IBM Carbon Tutorial with Next.js 13',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

**Características**:
- Importa estilos globais
- Define metadados para SEO
- Envolve toda a aplicação com o componente `Providers`

---

### 2. Providers (`src/app/providers.js`)

**Função**: Aplica o tema Carbon e estrutura o layout principal.

```1:15:src/app/providers.js
'use client';

import TutorialHeader from '@/components/TutorialHeader/TutorialHeader.js';
import { Content, Theme } from '@carbon/react';

export function Providers({ children }) {
  return (
    <Theme theme="g100">
      <div>
        <TutorialHeader />
        <Content>{children}</Content>
      </div>
    </Theme>
  );
}
```

**Componentes Utilizados**:
- **`Theme`**: Aplica o tema `g100` (tema escuro do Carbon)
- **`TutorialHeader`**: Cabeçalho de navegação
- **`Content`**: Container principal para o conteúdo das páginas

**Temas Disponíveis no Carbon**:
- `white` - Tema claro
- `g10`, `g90`, `g100` - Temas escuros (g100 é o mais escuro)

---

### 3. TutorialHeader (`src/Components/TutorialHeader/TutorialHeader.js`)

**Função**: Cabeçalho de navegação com menu lateral responsivo.

```20:81:src/Components/TutorialHeader/TutorialHeader.js
const TutorialHeader = () => (
  <HeaderContainer
    render={({ isSideNavExpanded, onClickSideNavExpand }) => (
      <Header aria-label="Carbon Tutorial">
        <SkipToContent />

        <HeaderMenuButton
          aria-label="Open menu"
          onClick={onClickSideNavExpand}
          isActive={isSideNavExpanded}
        />

        <HeaderName href="/" prefix="IBM">
          Carbon Tutorial
        </HeaderName>

        <HeaderNavigation aria-label="Carbon Tutorial">
          <HeaderMenuItem href="/repos">Repositories</HeaderMenuItem>
        </HeaderNavigation>

        <SideNav
          aria-label="Side navigation"
          expanded={isSideNavExpanded}
          isPersistent={false}
        >
          <SideNavItems>
            <HeaderSideNavItems>
              <HeaderMenuItem href="/repos">Repositories</HeaderMenuItem>
            </HeaderSideNavItems>
          </SideNavItems>
        </SideNav>

        <HeaderGlobalBar>
          <HeaderGlobalAction
            aria-label="Notifications"
            tooltipAlignment="center"
            className="action-icons"
          >
            <Notification size={20} />
          </HeaderGlobalAction>

          <HeaderGlobalAction
            aria-label="User Avatar"
            tooltipAlignment="center"
            className="action-icons"
          >
            <UserAvatar size={20} />
          </HeaderGlobalAction>

          <HeaderGlobalAction
            aria-label="App Switcher"
            tooltipAlignment="end"
          >
            <Switcher size={20} />
          </HeaderGlobalAction>
        </HeaderGlobalBar>
      </Header>
    )}
  />
);
```

**Funcionalidades**:
- **Menu Hambúrguer**: Abre/fecha menu lateral em dispositivos móveis
- **Navegação Principal**: Links para diferentes páginas
- **Menu Lateral**: Navegação responsiva para mobile
- **Ações Globais**: Ícones de notificações, perfil e switcher de apps
- **Acessibilidade**: Suporte a `aria-label` e `SkipToContent`

---

### 4. LandingPage (`src/app/home/page.js`)

**Função**: Página inicial com informações sobre o Carbon Design System.

**Estrutura**:
1. **Banner**: Título principal e breadcrumb
2. **Tabs**: Sistema de abas com conteúdo (About, Design, Develop)
3. **Princípios**: Seção mostrando os princípios do Carbon

**Componentes Carbon Utilizados**:
- `Breadcrumb` / `BreadcrumbItem`: Navegação hierárquica
- `Tabs` / `Tab` / `TabList` / `TabPanels` / `TabPanel`: Sistema de abas
- `Grid` / `Column`: Sistema de grid responsivo
- `Button`: Botões de ação
- `Image` (Next.js): Otimização de imagens

**Layout Responsivo**:
- **Large (lg)**: 16 colunas
- **Medium (md)**: 8 colunas
- **Small (sm)**: 4 colunas

---

### 5. RepoPage (`src/app/repos/page.js`)

**Função**: Página que busca e exibe repositórios do GitHub usando a API do Octokit.

#### Estrutura do Componente

```44:89:src/app/repos/page.js
export default function RepoPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function getCarbonRepos() {
      try {
        const res = await octokitClient.request('GET /orgs/{org}/repos', {
          org: 'carbon-design-system',
          per_page: 75,
          sort: 'updated',
          direction: 'desc',
        });

        if (res.status === 200) {
          setRows(getRowItems(res.data));
        } else {
          setError('Error obtaining repository data');
        }
      } catch (err) {
        setError('Error obtaining repository data');
      } finally {
        setLoading(false);
      }
    }

    getCarbonRepos();
  }, []);

  if (loading) {
    return 'Loading...';
  }

  if (error) {
    return `Error! ${error}`;
  }

  return (
    <Grid className="repo-page">
      <Column lg={16} md={8} sm={4} className="repo-page__r1">
        <RepoTable headers={headers} rows={rows} />
      </Column>
    </Grid>
  );
}
```

#### Estados do Componente

1. **`loading`**: Indica se os dados estão sendo carregados
2. **`error`**: Armazena mensagens de erro
3. **`rows`**: Array de dados formatados para a tabela

#### Funções Auxiliares

**`getRowItems`**: Transforma dados da API em formato para a tabela

```32:42:src/app/repos/page.js
const getRowItems = (rows) =>
  rows.map((row) => ({
    ...row,
    key: row.id,
    id: row.id.toString(),
    stars: row.stargazers_count,
    issueCount: row.open_issues_count,
    createdAt: new Date(row.created_at).toLocaleDateString(),
    updatedAt: new Date(row.updated_at).toLocaleDateString(),
    links: <LinkList url={row.html_url} homepageUrl={row.homepage} />,
  }));
```

**`LinkList`**: Componente para exibir links do repositório

```18:30:src/app/repos/page.js
const LinkList = ({ url, homepageUrl }) => (
  <ul style={{ display: 'flex' }}>
    <li>
      <Link href={url}>GitHub</Link>
    </li>
    {homepageUrl && (
      <li>
        <span>&nbsp;|&nbsp;</span>
        <Link href={homepageUrl}>Homepage</Link>
      </li>
    )}
  </ul>
);
```

**Headers da Tabela**:

```7:14:src/app/repos/page.js
const headers = [
  { key: 'name', header: 'Name' },
  { key: 'createdAt', header: 'Created' },
  { key: 'updatedAt', header: 'Updated' },
  { key: 'issueCount', header: 'Open Issues' },
  { key: 'stars', header: 'Stars' },
  { key: 'links', header: 'Links' },
];
```

---

### 6. RepoTable (`src/Components/RepoTable.js`)

**Função**: Componente de tabela reutilizável usando Carbon DataTable.

```14:55:src/Components/RepoTable.js
function RepoTable({ headers, rows }) {
  return (
    <DataTable
      rows={rows}
      headers={headers}
      isSortable
    >
      {({ rows, headers, getHeaderProps, getTableProps }) => (
        <TableContainer
          title="Carbon Repositories"
          description="A collection of public Carbon repositories."
        >
          <Table {...getTableProps()}>
            <TableHead>
              <TableRow>
                {headers.map((header) => (
                  <TableHeader
                    key={header.key}
                    {...getHeaderProps({ header })}
                  >
                    {header.header}
                  </TableHeader>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  {row.cells.map((cell) => (
                    <TableCell key={cell.id}>
                      {cell.value}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </DataTable>
  );
}
```

**Características**:
- **Render Props Pattern**: Usa função render para acessar props do DataTable
- **Ordenação**: `isSortable` permite ordenar colunas
- **Acessibilidade**: Estrutura semântica de tabela
- **Container**: `TableContainer` com título e descrição

**Componentes Carbon Utilizados**:
- `DataTable`: Componente principal (gerencia estado e lógica)
- `TableContainer`: Container com título e descrição
- `Table`: Elemento de tabela
- `TableHead` / `TableBody`: Estrutura semântica
- `TableRow` / `TableHeader` / `TableCell`: Elementos de linha e célula

---

## Fluxo de Dados

### Fluxo na Página de Repositórios

```
┌─────────────────────────────────────────────────────────┐
│                    RepoPage Component                    │
│                                                          │
│  1. Componente monta                                     │
│  2. useEffect executa                                    │
│  3. getCarbonRepos() é chamada                          │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Octokit API Request                       │  │
│  │  GET /orgs/carbon-design-system/repos             │  │
│  │  - per_page: 75                                   │  │
│  │  - sort: 'updated'                                │  │
│  │  - direction: 'desc'                              │  │
│  └──────────────────────────────────────────────────┘  │
│                          │                              │
│                          ▼                              │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Response Processing                      │  │
│  │  - res.data (array de repositórios)             │  │
│  │  - getRowItems() transforma dados                │  │
│  │  - setRows() atualiza estado                     │  │
│  └──────────────────────────────────────────────────┘  │
│                          │                              │
│                          ▼                              │
│  ┌──────────────────────────────────────────────────┐  │
│  │         RepoTable Component                      │  │
│  │  - Recebe headers e rows como props              │  │
│  │  - DataTable processa e formata                 │  │
│  │  - Renderiza tabela HTML                         │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Transformação de Dados

**Dados da API**:
```javascript
{
  id: 123456,
  name: "carbon-components-react",
  stargazers_count: 5000,
  open_issues_count: 45,
  created_at: "2018-01-15T10:30:00Z",
  updated_at: "2024-01-20T15:45:00Z",
  html_url: "https://github.com/carbon-design-system/carbon-components-react",
  homepage: "https://www.carbondesignsystem.com"
}
```

**Dados Transformados** (via `getRowItems`):
```javascript
{
  id: "123456",
  key: 123456,
  name: "carbon-components-react",
  stars: 5000,
  issueCount: 45,
  createdAt: "1/15/2018",
  updatedAt: "1/20/2024",
  links: <LinkList url="..." homepageUrl="..." />
}
```

---

## Integração com APIs

### Octokit Client

```16:16:src/app/repos/page.js
const octokitClient = new Octokit({});
```

**Configuração**:
- Instância global do cliente Octokit
- Pode ser configurado com token de autenticação: `new Octokit({ auth: 'token' })`
- Sem autenticação: limitado a 60 requisições/hora (rate limit do GitHub)

### Endpoint Utilizado

**GET /orgs/{org}/repos**
- **Organização**: `carbon-design-system`
- **Parâmetros**:
  - `per_page: 75` - Máximo de repositórios por página
  - `sort: 'updated'` - Ordena por data de atualização
  - `direction: 'desc'` - Ordem decrescente (mais recentes primeiro)

### Tratamento de Erros

```49:68:src/app/repos/page.js
  useEffect(() => {
    async function getCarbonRepos() {
      try {
        const res = await octokitClient.request('GET /orgs/{org}/repos', {
          org: 'carbon-design-system',
          per_page: 75,
          sort: 'updated',
          direction: 'desc',
        });

        if (res.status === 200) {
          setRows(getRowItems(res.data));
        } else {
          setError('Error obtaining repository data');
        }
      } catch (err) {
        setError('Error obtaining repository data');
      } finally {
        setLoading(false);
      }
    }

    getCarbonRepos();
  }, []);
```

**Estratégia**:
- **Try/Catch**: Captura erros de rede ou API
- **Status Check**: Verifica status HTTP 200
- **Error State**: Armazena mensagem de erro
- **Finally**: Sempre desativa loading

---

## Sistema de Grid e Layout

### Carbon Grid System

O Carbon usa um sistema de grid de **16 colunas** que se adapta a diferentes breakpoints.

**Breakpoints**:
- **Small (sm)**: ≥ 20rem (320px)
- **Medium (md)**: ≥ 42rem (672px)
- **Large (lg)**: ≥ 66rem (1056px)
- **X-Large (xlg)**: ≥ 82rem (1312px)
- **Max (max)**: ≥ 99rem (1584px)

### Uso do Grid

```82:88:src/app/repos/page.js
  return (
    <Grid className="repo-page">
      <Column lg={16} md={8} sm={4} className="repo-page__r1">
        <RepoTable headers={headers} rows={rows} />
      </Column>
    </Grid>
  );
```

**Explicação**:
- **`Grid`**: Container principal do grid
- **`Column lg={16}`**: Ocupa todas as 16 colunas em telas grandes
- **`Column md={8}`**: Ocupa 8 colunas (metade) em telas médias
- **`Column sm={4}`**: Ocupa 4 colunas em telas pequenas

### Offset e Span

```103:111:src/app/home/page.js
        <Column lg={{ start: 5, span: 3 }} md={{ start: 3, span: 6 }} sm={4} className="landing-page__title">
          Carbon is Open
        </Column>
        <Column lg={{ start: 9, span: 3 }} md={{ start: 3, span: 6 }} sm={4} className="landing-page__title">
          Carbon is Modular
        </Column>
        <Column lg={{ start: 13, span: 3 }} md={{ start: 3, span: 6 }} sm={4} className="landing-page__title">
          Carbon is Consistent
        </Column>
```

**Sintaxe Avançada**:
- **`start`**: Coluna inicial
- **`span`**: Número de colunas a ocupar

---

## Temas e Estilização

### Tema Aplicado

```8:8:src/app/providers.js
    <Theme theme="g100">
```

**Tema g100**: Tema escuro mais profundo do Carbon, ideal para aplicações enterprise.

### Estilos Globais

```1:32:src/app/globals.scss
@use '@carbon/react';
@use '@/components/TutorialHeader/tutorial-header';
@use '@/app/home/landing-page';
@use '@/app/repos/repo-page';
@use '@carbon/react/scss/breakpoint' as *;

/// Remove overrides once Carbon bugs are fixed upstream.
/// Need grid option to not add page gutters at large viewports, to also use when nesting grids
/// @link https://github.com/carbon-design-system/carbon/issues/2792
@media (min-width: 42rem) {
  .cds--grid--no-gutter {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/// Padding was introduced in 10.3.0, needs an option to let grid set the viewport gutter
/// @link https://github.com/carbon-design-system/carbon/issues/3010

.cds--content {
  margin-top: 3rem;
  padding: 0;
  background: var(--cds-background);
}

.cds--content .cds--css-grid {
  max-width: 100%;
  @include breakpoint(md) {
    padding-left: 20px;
    padding-right: 20px;
  }
}
```

**Características**:
- Importa estilos do Carbon React
- Importa estilos específicos de componentes
- Overrides para correções de bugs conhecidos
- Customizações do container de conteúdo

### Variáveis CSS do Carbon

O Carbon expõe variáveis CSS customizáveis:
- `--cds-background`: Cor de fundo
- `--cds-text-primary`: Cor de texto primária
- `--cds-link-primary`: Cor de links
- E muitas outras...

---

## Configurações

### jsconfig.json

```1:7:jsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Função**: Define aliases de importação
- `@/` aponta para `./src/`
- Permite imports como `@/Components/RepoTable`

### next.config.js

```1:5:next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = nextConfig;
```

**Configuração Atual**: Básica, sem customizações especiais.

### package.json - Scripts

```8:16:package.json
  "scripts": {
    "build": "next build",
    "dev": "next dev",
    "start": "next start",
    "lint": "next lint",
    "ci-check": "yarn format:diff",
    "clean": "yarn cache clean && yarn install",
    "format": "prettier --write \"**/*.{js,md,scss}\"",
    "format:diff": "prettier --list-different \"**/*.{js,md,scss}\""
  },
```

**Scripts Disponíveis**:
- `dev`: Inicia servidor de desenvolvimento
- `build`: Cria build de produção
- `start`: Inicia servidor de produção
- `lint`: Executa ESLint
- `format`: Formata código com Prettier

---

## Funcionamento Detalhado

### Ciclo de Vida da Aplicação

1. **Inicialização**:
   - Next.js carrega `layout.js`
   - Estilos globais são importados
   - `Providers` é renderizado

2. **Renderização do Layout**:
   - Tema `g100` é aplicado
   - `TutorialHeader` é renderizado
   - Conteúdo da página é renderizado em `<Content>`

3. **Navegação**:
   - Usuário clica em link no header
   - Next.js faz roteamento client-side
   - Nova página é renderizada

4. **Página de Repositórios**:
   - Componente monta
   - `useEffect` dispara
   - Requisição à API é feita
   - Dados são transformados
   - Tabela é renderizada

### Render Props Pattern

O `DataTable` do Carbon usa o padrão **Render Props**:

```21:52:src/Components/RepoTable.js
      {({ rows, headers, getHeaderProps, getTableProps }) => (
        <TableContainer
          title="Carbon Repositories"
          description="A collection of public Carbon repositories."
        >
          <Table {...getTableProps()}>
            <TableHead>
              <TableRow>
                {headers.map((header) => (
                  <TableHeader
                    key={header.key}
                    {...getHeaderProps({ header })}
                  >
                    {header.header}
                  </TableHeader>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  {row.cells.map((cell) => (
                    <TableCell key={cell.id}>
                      {cell.value}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
```

**Vantagens**:
- Flexibilidade na renderização
- Acesso a props e métodos do DataTable
- Controle total sobre a estrutura HTML

### Gerenciamento de Estado

**Estados Locais** (useState):
- `loading`: Controla estado de carregamento
- `error`: Armazena erros
- `rows`: Dados da tabela

**Efeitos** (useEffect):
- Executa uma vez na montagem (`[]` como dependência)
- Busca dados da API
- Atualiza estados

### Acessibilidade

O Carbon Design System prioriza acessibilidade:

- **ARIA Labels**: Todos os componentes têm labels apropriados
- **Keyboard Navigation**: Suporte completo a navegação por teclado
- **Screen Readers**: Estrutura semântica adequada
- **Skip Links**: `SkipToContent` para navegação rápida
- **Focus Management**: Gerenciamento adequado de foco

### Performance

**Otimizações**:
- **Next.js Image**: Otimização automática de imagens
- **Code Splitting**: Automático com App Router
- **Client Components**: Apenas onde necessário (`'use client'`)
- **Lazy Loading**: Componentes carregados sob demanda

---

## Conclusão

Este sistema demonstra uma implementação completa do Carbon Design System em Next.js 13, incluindo:

- ✅ Estrutura de layout responsiva
- ✅ Integração com APIs externas
- ✅ Componentes reutilizáveis
- ✅ Gerenciamento de estado
- ✅ Tratamento de erros
- ✅ Acessibilidade
- ✅ Temas customizáveis
- ✅ Sistema de grid responsivo

O código segue as melhores práticas do React e Next.js, utilizando os componentes do Carbon para criar uma interface moderna, acessível e responsiva.

---

## Referências

- [Carbon Design System](https://www.carbondesignsystem.com/)
- [Carbon React Components](https://react.carbondesignsystem.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Octokit Documentation](https://github.com/octokit/octokit.js)

---

**Documento gerado em**: Janeiro 2024  
**Versão do Sistema**: 0.1.0  
**Última atualização**: Janeiro 2024

