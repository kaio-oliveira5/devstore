# DevStore — Digital Products Marketplace

Desafio técnico Full Stack Júnior: catálogo digital, carrinho, checkout, pedidos e pagamentos.

> **Estado da integração:** a aplicação roda localmente com `PAYMENT_PROVIDER=demo`, um modo demonstrativo claramente identificado. O adapter Pagsmile está isolado e requer credenciais, documentação da conta e implementação/validação do contrato de API específico. Não afirmar que pagamentos reais Sandbox foram testados sem realizar essa validação.

## Stack
- Frontend: React + TypeScript + Vite
- Backend: Python + Django REST Framework
- Banco: PostgreSQL (Docker) ou SQLite local para desenvolvimento rápido
- Pagamentos: adapter isolado; demo mode; preparação para Pagsmile

## Funcionalidades
- Catálogo e pesquisa por nome
- Filtro por categoria e ordenação
- Detalhe do produto
- Carrinho persistido em `localStorage`, quantidade, remoção e totais
- Checkout com validação básica de nome/e-mail
- Backend recalcula preço a partir do banco
- Pedido e itens persistidos
- Status de pedido/pagamento
- Consulta de pedidos pelo e-mail (demo, sem autenticação)
- Django Admin
- API documentada neste README

## Requisitos
- Node.js 20+
- Python 3.11+
- Docker Desktop (opcional, recomendado para PostgreSQL)

## Execução com Docker
1. Copie `.env.example` para `.env`.
2. Execute `docker compose up --build`.
3. Frontend: http://localhost:5173
4. API: http://localhost:8000/api/
5. Admin: http://localhost:8000/admin/ (crie usuário com `docker compose exec backend python manage.py createsuperuser`)

O compose inicia o backend e frontend; o backend usa PostgreSQL.

## Execução manual
### Backend
```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example ../.env  # ajuste DATABASE_URL ou use SQLite local
python manage.py makemigrations store payments
python manage.py migrate
python manage.py seed_products
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

O frontend usa `VITE_API_URL` (padrão `http://localhost:8000/api`).

## Variáveis de ambiente
Veja `.env.example`. Nunca commite `.env` ou credenciais.

- `PAYMENT_PROVIDER=demo`: checkout de demonstração local, **não é gateway**.
- `PAYMENT_PROVIDER=pagsmile`: adapter fica desabilitado até configuração e validação do contrato/credenciais. Veja `backend/payments/gateway.py` e `docs/PAGSMILE.md`.

## API
- `GET /api/products/` — catálogo; aceita `?search=` e `?category=`.
- `GET /api/products/{id}/` — detalhe.
- `GET /api/categories/` — categorias.
- `POST /api/orders/` — cria pedido e inicia tentativa de pagamento.
- `GET /api/orders/{id}/` — detalhes do pedido.
- `GET /api/orders/?email=cliente@email.com` — pedidos por e-mail (somente demonstração; sem autenticação).
- `POST /api/payments/{id}/refresh/` — atualização demonstrativa do status.
- `POST /api/payments/webhook/` — endpoint reservado; validação específica do gateway ainda deve ser implementada.

### Exemplo de criação
```json
{
  "customer_name": "Maria Silva",
  "customer_email": "maria@example.com",
  "items": [{"product_id": 1, "quantity": 2}]
}
```
O backend calcula os preços e o total; valores enviados pelo navegador não são aceitos como fonte confiável.

## IA utilizada
ChatGPT foi utilizado como apoio no planejamento, criação inicial de estrutura, revisão de requisitos, geração assistida de código e documentação. O código precisa ser revisado, compreendido e testado pelo candidato. O candidato deve registrar os ajustes realizados, os testes executados e explicar as decisões técnicas na entrevista. Não declarar validação de gateway que não tenha sido executada.

## Limitações e próximos passos
- Configurar credenciais Sandbox e validar a integração Pagsmile com documentação fornecida à conta.
- Implementar autenticação/assinatura de webhook.
- Adicionar testes automatizados de API e frontend.
- Deploy e HTTPS.
- Autenticação para histórico de pedidos (a consulta por e-mail é demonstrativa).
- Entrega segura dos arquivos digitais após pagamento confirmado.

## Troubleshooting
- Se a API não responder, confira se o backend está ativo em `http://localhost:8000`.
- Se o catálogo estiver vazio, execute `python manage.py seed_products`.
- Se o banco mudou, execute `python manage.py makemigrations store payments` e `python manage.py migrate`.
- Se `npm install` falhar, verifique a conexão e a versão do Node (20+).
- A loja usa imagens externas de demonstração; substitua por assets locais antes de um deploy definitivo.
