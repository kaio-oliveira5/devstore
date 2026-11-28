# DevStore — Digital Products Marketplace

Marketplace de produtos digitais desenvolvido como desafio técnico Full Stack Júnior, com catálogo de produtos, carrinho de compras, checkout, gerenciamento de pedidos e fluxo demonstrativo de pagamentos.

O projeto utiliza React e TypeScript no frontend, Django REST Framework no backend e PostgreSQL para persistência de dados.

---

## Sobre o projeto

A DevStore é uma aplicação de e-commerce voltada à comercialização de produtos digitais. O objetivo é implementar uma experiência completa de compra, desde a navegação pelo catálogo até a criação do pedido e acompanhamento do status do pagamento.

A aplicação possui uma arquitetura separada entre frontend e backend, com comunicação por API REST.

> **Pagamento demonstrativo:** atualmente, a aplicação utiliza `PAYMENT_PROVIDER=demo`. Os pagamentos são simulados e não realizam transações financeiras reais. A integração com a Pagsmile está preparada estruturalmente, mas depende da configuração de credenciais e da validação do contrato de API específico.

---

## Tecnologias utilizadas

### Frontend

- React
- TypeScript
- Vite
- React Router
- Context API
- CSS
- LocalStorage
- Lucide React

### Backend

- Python
- Django
- Django REST Framework
- PostgreSQL
- SQLite para desenvolvimento local

### Infraestrutura e ferramentas

- Docker
- Docker Compose
- Git
- GitHub

---

## Funcionalidades

### Produtos

- Catálogo de produtos digitais
- Pesquisa por nome
- Filtro por categoria
- Ordenação de produtos
- Página de detalhes do produto
- Exibição de preços e descontos

### Carrinho

- Adicionar produtos
- Alterar quantidade
- Remover produtos
- Cálculo automático de subtotal e total
- Persistência do carrinho utilizando LocalStorage

### Checkout

- Validação de nome e e-mail
- Seleção de método de pagamento
- Pix demonstrativo
- Cartão demonstrativo
- Criação de pedidos através da API

### Pedidos

- Criação e persistência de pedidos
- Registro dos itens e valores do pedido
- Consulta de pedidos utilizando e-mail
- Visualização dos detalhes do pedido
- Acompanhamento do status do pedido e pagamento

### Pagamentos

- Adapter de pagamento isolado
- Provider demonstrativo (`demo`)
- Registro do método de pagamento
- Status inicial pendente
- Simulação de aprovação
- Atualização do status do pagamento
- Atualização do pedido após aprovação

### Administração

- Django Admin
- Gerenciamento de produtos, categorias, pedidos e pagamentos

---

## Fluxo demonstrativo de pagamento

O fluxo de pagamento atual funciona em modo de demonstração.

1. O cliente adiciona produtos ao carrinho.
2. Informa seus dados no checkout.
3. Seleciona Pix ou Cartão.
4. O backend valida os produtos e recalcula os valores.
5. O pedido é criado e o pagamento fica inicialmente pendente.
6. Na página do pedido, é possível simular a aprovação.
7. Após a aprovação simulada, o pagamento é atualizado para `APPROVED` e o pedido para `PAID`.

**Nenhuma transação financeira real é realizada.**

A atualização de status e a simulação de aprovação são operações separadas.

---

## Arquitetura

```text
DevStore
│
├── frontend
│   ├── React
│   ├── TypeScript
│   ├── Vite
│   ├── Context API
│   └── React Router
│
├── backend
│   ├── Django
│   ├── Django REST Framework
│   ├── Store
│   └── Payments
│
└── Database
    ├── PostgreSQL
    └── SQLite (desenvolvimento local)
```

---

## Estrutura do projeto

```text
devstore_project/
│
├── backend/
│   ├── config/
│   ├── payments/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── gateway.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── store/
│   │   ├── migrations/
│   │   ├── management/
│   │   │   └── commands/
│   │   │       └── seed_products.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles.css
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
│
├── .env.example
├── docker-compose.yml
├── README.md
└── Dockerfile
```

---

## Requisitos

- Node.js 20 ou superior
- Python 3.11 ou superior
- Docker Desktop (opcional, recomendado para PostgreSQL)

---

## Como executar com Docker

### 1. Configurar variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Configure as variáveis necessárias no arquivo `.env`.

### 2. Iniciar a aplicação

```bash
docker compose up --build
```

### 3. Acessar os serviços

| Serviço      | URL                          |
| ------------ | ---------------------------- |
| Frontend     | http://localhost:5173        |
| API          | http://localhost:8000/api/   |
| Django Admin | http://localhost:8000/admin/ |

### 4. Criar usuário administrador

```bash
docker compose exec backend python manage.py createsuperuser
```

---

## Execução manual

### Backend

Entre na pasta do backend:

```bash
cd backend
```

Crie um ambiente virtual:

```bash
python -m venv .venv
```

Ative o ambiente virtual.

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**Linux/macOS:**

```bash
source .venv/bin/activate
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Configure as variáveis de ambiente conforme o arquivo `.env.example`.

Execute as migrations:

```bash
python manage.py migrate
```

Popule o catálogo de produtos:

```bash
python manage.py seed_products
```

Inicie o servidor:

```bash
python manage.py runserver
```

Backend disponível em:

```text
http://localhost:8000
```

### Frontend

Em outro terminal:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

Frontend disponível em:

```text
http://localhost:5173
```

---

## Variáveis de ambiente

As configurações estão documentadas no arquivo `.env.example`.

Principais configurações:

| Variável           | Descrição                               |
| ------------------ | --------------------------------------- |
| `PAYMENT_PROVIDER` | Provider de pagamento utilizado         |
| `DATABASE_URL`     | URL de conexão com o banco              |
| `VITE_API_URL`     | URL base da API utilizada pelo frontend |

### Provider demonstrativo

```env
PAYMENT_PROVIDER=demo
```

O modo `demo` permite testar o fluxo de criação e aprovação de pagamentos sem realizar transações reais.

### Pagsmile

```env
PAYMENT_PROVIDER=pagsmile
```

O adapter da Pagsmile está isolado na arquitetura de pagamentos, mas a integração real ainda depende de:

- Credenciais disponibilizadas pela conta.
- Configuração do ambiente Sandbox.
- Validação do contrato de API.
- Implementação e validação das requisições.
- Testes reais de integração.

Consulte:

```text
backend/docs/PAGSMILE.md
```

---

## API

### Produtos

| Método | Endpoint              | Descrição              |
| ------ | --------------------- | ---------------------- |
| GET    | `/api/products/`      | Listagem de produtos   |
| GET    | `/api/products/{id}/` | Detalhes de um produto |
| GET    | `/api/categories/`    | Listagem de categorias |

A listagem de produtos aceita parâmetros de pesquisa e categoria.

Exemplo:

```text
/api/products/?search=curso
/api/products/?category=1
```

### Pedidos

| Método | Endpoint                     | Descrição                    |
| ------ | ---------------------------- | ---------------------------- |
| POST   | `/api/orders/`               | Criar pedido                 |
| GET    | `/api/orders/{id}/`          | Consultar detalhes do pedido |
| GET    | `/api/orders/?email={email}` | Consultar pedidos por e-mail |

A consulta de pedidos por e-mail é demonstrativa e não possui autenticação de usuário.

### Pagamentos

| Método | Endpoint                                | Descrição                       |
| ------ | --------------------------------------- | ------------------------------- |
| POST   | `/api/payments/{id}/refresh/`           | Consultar/atualizar status      |
| POST   | `/api/payments/{id}/simulate-approval/` | Simular aprovação de pagamento  |
| POST   | `/api/payments/webhook/`                | Endpoint reservado para webhook |

O endpoint de simulação está disponível somente para pagamentos demonstrativos.

O webhook está reservado para futura integração e ainda não possui validação específica do gateway.

---

## Exemplo de criação de pedido

Endpoint:

```http
POST /api/orders/
```

Payload:

```json
{
  "customer_name": "Maria Silva",
  "customer_email": "maria@example.com",
  "payment_method": "PIX",
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    }
  ]
}
```

Métodos de pagamento disponíveis no modo demonstrativo:

```text
PIX
CARD
```

O backend valida os produtos, verifica a disponibilidade e recalcula os preços e o total utilizando os dados armazenados no banco.

Os valores enviados pelo frontend não são considerados uma fonte confiável para o cálculo do pedido.

---

## Testes e validações

Durante o desenvolvimento foram realizadas verificações de funcionamento do backend e frontend.

### Backend

```bash
python manage.py check
```

Resultado esperado:

```text
System check identified no issues (0 silenced).
```

### Frontend

```bash
npm run build
```

O comando executa a verificação de TypeScript e a compilação de produção utilizando Vite.

### Fluxo de pagamento

Foram validados os fluxos demonstrativos de:

- Criação de pedido com Pix.
- Criação de pedido com Cartão.
- Registro do método de pagamento.
- Status inicial pendente.
- Simulação de aprovação.
- Atualização do pagamento para aprovado.
- Atualização do pedido para pago.

---

## Segurança e limitações

- O checkout utiliza validação básica de dados.
- O backend recalcula valores e valida os produtos.
- A consulta de pedidos por e-mail não possui autenticação.
- Os pagamentos são demonstrativos.
- Não há processamento financeiro real.
- O webhook ainda precisa de validação de assinatura e regras específicas do gateway.
- Os arquivos digitais ainda não possuem fluxo seguro de entrega após confirmação do pagamento.
- As imagens dos produtos utilizam recursos externos de demonstração.

---

## Próximos passos

- Implementar e validar a integração real com Pagsmile.
- Implementar autenticação de usuários.
- Proteger o histórico de pedidos.
- Implementar validação e assinatura de webhooks.
- Criar testes automatizados para API e frontend.
- Implementar entrega segura dos produtos digitais.
- Configurar deploy e HTTPS.
- Substituir imagens externas por assets próprios.

---

## Utilização de Inteligência Artificial

O projeto foi desenvolvido com auxílio de Inteligência Artificial, utilizando prompts como ferramenta de apoio na criação da estrutura inicial, implementação de funcionalidades, desenvolvimento de componentes, integração entre frontend e backend e elaboração da documentação.

O código gerado foi analisado e revisado por mim, com ajustes, correções e alterações manuais realizados durante o desenvolvimento. Também foram executados testes e validações para verificar o funcionamento das funcionalidades implementadas.

A Inteligência Artificial foi utilizada como ferramenta de apoio ao desenvolvimento, enquanto a análise dos resultados, validação das funcionalidades, identificação de problemas e decisões sobre os ajustes realizados fizeram parte do meu processo de desenvolvimento e aprendizado.

O objetivo foi utilizar a IA de forma assistida, buscando compreender a implementação, revisar o código gerado e evoluir tecnicamente durante a construção do projeto.

---

## Autor

**Kaio Oliveira**

Desenvolvedor Full Stack Python | React | TypeScript

GitHub: [kaio-oliveira5](https://github.com/kaio-oliveira5)
