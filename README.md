# Ambev QA Automation Challenge

## Objetivo do Projeto

Este projeto reúne uma suíte de testes automatizados, desenvolvida em JavaScript com Cypress, para validar os principais fluxos da aplicação ServeRest, tanto na API (backend) quanto na interface web (frontend).

Os testes buscam aumentar a qualidade e a confiabilidade do sistema ao verificar jornadas essenciais, como cadastro e autenticação de usuários, além do gerenciamento de produtos e carrinhos.

## Estrutura do Projeto

```text
cypress/
├── e2e/                         # Features de API e interface web
├── fixtures/schemas/            # Schemas JSON para validação de respostas
├── pages/                       # Page Objects da interface web
└── support/
    ├── api/
    │   ├── endpoints/           # Clientes por recurso da API
    │   ├── factories/           # Dados de teste
    │   └── validators/          # Validação de schemas
    ├── step_definitions/
    │   ├── api/                 # Steps dos testes de API
    │   └── web/                 # Steps dos testes web
    └── utils/                   # Clientes e dados auxiliares
cypress.config.js                # Configuração do Cypress e Cucumber
package.json                     # Dependências e comandos do projeto
```

## Dependências

- Cypress 14.2.0
- `@badeball/cypress-cucumber-preprocessor`
- `@bahmutov/cypress-esbuild-preprocessor` e `esbuild`
- `@shelex/cypress-allure-plugin` e `allure-commandline`
- `ajv` para validação de schemas JSON
- `rimraf` para limpeza dos resultados do Allure

## Instalação

### Pré-requisitos

- Git
- Node.js em uma versão compatível com Cypress 14
- Yarn Classic (1.x)

### Clonar o projeto

```bash
git clone URL_DO_REPOSITORIO
cd ambev-qa-automation
```

Substitua `URL_DO_REPOSITORIO` pela URL do repositório.

### Instalar dependências

```bash
yarn install
```

Se o binário do Cypress ainda não estiver instalado:

```bash
yarn cypress install
```

## Execução dos Testes

Os comandos abaixo separam as features de API das features web:

| Tipo | Interface Cypress | Terminal (headless) |
|---|---|---|
| API | `yarn cy:open:api` | `yarn cy:run:api` |
| Web | `yarn cy:open:web` | `yarn cy:run:web` |

Para executar todas as features pelo terminal:

```bash
yarn cy:run
```

Para gerar relatórios Allure após executar os testes:

```bash
yarn test:api:allure
yarn test:web:allure
```

## Testes de API

### Aplicação testada

API ServeRest: <https://serverest.dev>

### Cenários

- Cadastro de usuário e rejeição de e-mail duplicado
- Login com credenciais válidas e rejeição de senha inválida
- Cadastro de produto com administrador e rejeição sem token
- Listagem de produtos
- Cadastro de carrinho e rejeição de um segundo carrinho para o mesmo usuário
- Conclusão da compra e remoção do carrinho
- Validação de schemas JSON das respostas cobertas

## Testes Web (E2E)

### Aplicação testada

Interface ServeRest: <https://front.serverest.dev>

### Cenários

- Login como administrador e validação da área administrativa
- Cadastro de usuários comum e administrador
- Listagem e confirmação de usuários cadastrados
- Cadastro e confirmação de produtos cadastrados
- Rejeição de cadastro de usuário com e-mail duplicado

## Autor

Moisés Inácio
QA Engineer -- Automação de Testes

Projeto criado para prática de automação e demonstração de habilidades técnicas.
