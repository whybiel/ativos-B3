# B3 Quotes

Aplicação full-stack para **consultar e comparar o histórico de preços de ativos da B3**.  
Você escolhe um ou mais tickers e um intervalo de datas; a API busca os dados na [Brapi](https://brapi.dev), e o frontend exibe gráfico, resumo (variação %, mín/máx) e indicador de cache.

---

## Visão geral

| Camada | Stack | Porta padrão |
|--------|--------|--------------|
| Backend | Node.js, Express, TypeScript, Zod, Axios | `3000` |
| Frontend | React, Vite, TypeScript, MUI, React Hook Form, Zod | `3001` |

```
repo/
├── backend/     # API REST
└── frontend/    # Interface web
```

---

## Backend

API responsável por receber a consulta, validar o payload, buscar preços históricos na Brapi e devolver uma resposta normalizada para o gráfico.

### Arquitetura

- **Rotas** → `POST /stocks/history`
- **Controller** → valida entrada e responde
- **Service** → orquestra cache + provider
- **Provider (Brapi)** → integração com a API externa
- **Cache em memória** → TTL de 1 hora (reduz chamadas repetidas)
- **Zod** → validação de `symbols`, `startDate` e `endDate`
- **Error handler** → erros tipados (validação, Brapi, internos)

### Endpoint principal

```http
POST /stocks/history
Content-Type: application/json
```

**Body:**

```json
{
  "symbols": ["PETR4", "VALE3"],
  "startDate": "2024-01-01",
  "endDate": "2024-01-31"
}
```

**Resposta (exemplo):**

```json
{
  "series": [
    {
      "symbol": "PETR4",
      "points": [
        { "date": "2024-01-02", "close": 37.78 }
      ]
    }
  ],
  "meta": {
    "startDate": "2024-01-01",
    "endDate": "2024-01-31",
    "cached": false
  }
}
```

### Variáveis de ambiente (`backend/.env`)

```env
PORT=3000
BRAPI_TOKEN=sua_chave_brapi
```

> Obtenha o token em [brapi.dev](https://brapi.dev).

### Como rodar o backend

```bash
cd backend
npm install
cp .env.example .env   # ou crie o .env manualmente
# edite o .env e cole o BRAPI_TOKEN

npm run dev
```

A API sobe em `http://localhost:3000`.

Scripts úteis:

- `npm run dev` — desenvolvimento com reload
- `npm run build` — compila TypeScript
- `npm start` — roda o build (`dist/`)

---

## Frontend

Interface **B3 Quotes** para montar a consulta e visualizar o histórico.

### O que a UI oferece

- Formulário com seleção de ativos e datas (validação com Zod + React Hook Form)
- Atalhos de período: `7D`, `1M`, `3M`, `YTD`
- Gráfico de linhas (MUI X Charts) com comparação multiativo
- Cards de resumo por ativo: preço inicial/final, variação %, mín/máx
- Estados de loading, erro e empty state
- Chip quando a resposta veio do **cache**

### Variáveis de ambiente (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3000
```

### Como rodar o frontend

```bash
cd frontend
npm install
cp .env.example .env   # ou crie o .env manualmente

npm run dev
```

A aplicação abre em `http://localhost:3001`.

Scripts úteis:

- `npm run dev` — Vite em desenvolvimento
- `npm run build` — build de produção
- `npm run preview` — preview do build

---

## Como rodar o projeto completo

1. **Suba o backend** (porta `3000`) com `BRAPI_TOKEN` válido.
2. **Suba o frontend** (porta `3001`) com `VITE_API_URL=http://localhost:3000`.
3. No navegador, abra `http://localhost:3001`, selecione ativos + período e clique em **Consultar Preços**.

Ordem importa: o front depende da API estar disponível.

### Checklist rápido

- [ ] Node.js instalado (recomendado: LTS)
- [ ] `backend/.env` com `BRAPI_TOKEN`
- [ ] `frontend/.env` com `VITE_API_URL`
- [ ] Backend em `http://localhost:3000`
- [ ] Frontend em `http://localhost:3001`

---

## Observações

- O cache do backend é **em memória** (reiniciar o servidor limpa o cache).
- Datas no contrato da API usam o formato `YYYY-MM-DD`.
- CORS está habilitado no backend para facilitar o desenvolvimento local.
