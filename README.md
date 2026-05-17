# 🧪 Projeto de Testes — Sauce Demo & Restful-Booker

Projeto de testes manuais e automatizados cobrindo uma aplicação de e-commerce (UI) e uma API REST de reservas de hotel, desenvolvido com foco em qualidade de software seguindo as diretrizes da norma **ISO 29119-3:2021**.

---

## 👨‍💻 Autor

**Pedro Lucas de Carvalho Pinheiro**  
Maracanaú, CE — Maio de 2026

---

## 🛠️ Ferramentas Utilizadas

| Ferramenta | Versão | Uso |
|---|---|---|
| [Cypress](https://www.cypress.io/) | 15.15.0 | Automação de testes UI e API |
| [Insomnia](https://insomnia.rest/) | — | Execução e documentação manual dos requests |
| Node.js | 22.13.0 | Ambiente de execução |
| Electron | 37.6.0 | Runner do Cypress |
| Google Chrome | Versão mais recente | Testes manuais de UI |

---

## 📁 Estrutura do Projeto

```
├── Analise de Riscos/
├── Collections/
├── Environment/
├── Plano de Teste/
├── prints API/
├── prints UI/
├── Relatório de Bugs/
├── Relatório de Testes - API/
├── Relatório de Testes - UI/
├── Sugestões de Melhorias/
├── Testes automatizados - API/
└── Testes automatizados - UI/
```

---

## 🎯 Aplicações Testadas

### UI — Sauce Demo
Plataforma de e-commerce para fins de treinamento em testes de software.  
🔗 https://www.saucedemo.com/v1/

**Credenciais:**
| Usuário | Senha |
|---|---|
| `standard_user` | `secret_sauce` |

### API — Restful-Booker
API REST de gerenciamento de reservas de hotel.  
🔗 https://restful-booker.herokuapp.com/apidoc/index.html

**Credenciais:**
| Campo | Valor |
|---|---|
| username | `admin` |
| password | `password123` |

> ⚠️ O ambiente da Restful-Booker reseta todos os dados a cada **10 minutos**. Certifique-se de criar os bookings necessários antes de executar os testes de filtro e de operações que dependem de IDs existentes.

---

## ✅ Cobertura de Testes

### UI Testing — Sauce Demo

| Área | Cenários |
|---|---|
| Login | Campos vazios, usuário incorreto, senha incorreta, login correto |
| Filtros | A-Z, Z-A, maior para menor preço, menor para maior preço |
| Fluxo de Compra | Seleção de produto, check-in, campos vazios no checkout, limite de caracteres |
| Remoção do Carrinho | Remover item pelo botão Remove |
| Navegação | All Items, About, Logout, Reset App State |
| Logout | Logout com sucesso |

### API Testing — Restful-Booker

| Área | Cenários |
|---|---|
| Auth | Campos vazios, usuário incorreto, senha incorreta, autenticação correta |
| Create Booking | Campos faltando, criação correta |
| Get Booking | ID inválido, get por ID, get all bookings |
| Update Booking | PUT com campos faltando, PUT completo, PATCH parcial |
| Delete Booking | ID inválido, deleção correta |
| Filtros | Por firstname, lastname, checkin, checkout, combinado |

---

## 🚀 Como Executar os Testes Automatizados

### Pré-requisitos

- Node.js 22.13.0 ou superior instalado
- Cypress instalado no projeto

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Acesse a pasta de testes automatizados
cd "Testes automatizados - UI"
# ou
cd "Testes automatizados - API"

# Instale as dependências
npm install
```

### Execução

```bash
# Abre a interface visual do Cypress
npx cypress open
```

Após abrir, selecione o arquivo de teste desejado na interface do Cypress para executar.

---

## 🐛 Bugs Encontrados

Um resumo dos principais defeitos identificados durante os testes:

| ID | Sistema | Descrição | Severidade |
|---|---|---|---|
| BUG-API-01 | Restful-Booker | Status 200 retornado em falhas de autenticação | Alto |
| BUG-API-02 | Restful-Booker | Status 500 retornado para campos obrigatórios ausentes | Médio |
| BUG-UI-01 | Sauce Demo | Filtro "Price High to Low" ordena incorretamente | Alto |
| BUG-UI-02 | Sauce Demo | Filtro "Price Low to High" ordena incorretamente | Alto |
| BUG-UI-03 | Sauce Demo | Botão "Remove" não atualiza após Reset App State | Médio |
| BUG-UI-04 | Sauce Demo | Campos do checkout sem limite de caracteres | Médio |

> 📄 Detalhes completos no documento **Relatório de Bugs**.

---

## 📋 Documentação

Toda a documentação do projeto está organizada nas pastas correspondentes:

- **Plano de Teste/** — Escopo, estratégia, critérios de entrada/saída e cronograma
- **Relatório de Testes - UI/** — Casos de teste executados no Sauce Demo
- **Relatório de Testes - API/** — Casos de teste executados na Restful-Booker
- **Relatório de Bugs/** — Bugs identificados com passos para reproduzir
- **Sugestões de Melhorias/** — Propostas de correção e melhoria
- **Analise de Riscos/** — Riscos identificados com matriz de probabilidade e impacto
- **Collections/** — Collection exportada do Insomnia (formato Insomnia v5)
- **Environment/** — Variáveis de ambiente exportadas do Insomnia
- **prints UI/** — Evidências em capturas de tela dos testes manuais de UI
- **prints API/** — Evidências em capturas de tela dos testes manuais de API

---

## ⚠️ Premissas Assumidas

- Os testes manuais foram executados no navegador Google Chrome na versão mais recente disponível na data de execução (15/05/2026)
- Para os testes de API que dependem de autenticação, o token é gerado previamente via `POST /auth` e utilizado nos headers das requisições subsequentes
- O ambiente da Restful-Booker é volátil (reset a cada 10 minutos), portanto os testes automatizados de API criam seus próprios dados no `before()` de cada suite
- Os filtros de preço do Sauce Demo foram testados com o usuário `standard_user`; o comportamento pode variar com outros tipos de usuário
- Testes de responsividade, acessibilidade, performance e segurança avançada estão fora do escopo deste projeto
