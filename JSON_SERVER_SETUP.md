# 🚀 Configuração do JSON Server para Avaliações Online

## 📋 O que é o JSON Server?

O JSON Server é uma solução simples para criar uma API REST fake usando apenas um arquivo JSON. É perfeito para desenvolvimento e prototipagem.

## 🛠️ Instalação e Configuração

### 1. Instalar JSON Server

```bash
npm install -g json-server
```

### 2. Rodar o Servidor

```bash
# Na pasta do projeto
json-server --watch db.json --port 3001
```

### 3. Verificar se está funcionando

Acesse: http://localhost:3001/recipe-ratings

Você deve ver as avaliações iniciais em formato JSON.

## 🔄 Como Funciona

### Endpoints Disponíveis:

- **GET** `/recipe-ratings` - Lista todas as avaliações
- **GET** `/recipe-ratings/:id` - Busca avaliação específica
- **POST** `/recipe-ratings` - Cria nova avaliação
- **PUT** `/recipe-ratings/:id` - Atualiza avaliação existente
- **DELETE** `/recipe-ratings/:id` - Remove avaliação

### Estrutura dos Dados:

```json
{
  "id": "receita-1",
  "recipeId": "receita-1",
  "recipeName": "Nome da Receita",
  "totalRating": 15,
  "totalRatings": 3,
  "averageRating": 5.0,
  "ratings": {
    "user-1": 5,
    "user-2": 4,
    "user-3": 5
  }
}
```

## 🎯 Como Usar no Projeto

### Opção 1: Usar o Componente JSON Server

1. Substitua o import no `RecipeDetail.tsx`:

```typescript
// Em vez de:
import { RecipeRating } from "./RecipeRating";

// Use:
import { RecipeRatingJSONServer as RecipeRating } from "./RecipeRatingJSONServer";
```

### Opção 2: Modificar o Componente Existente

1. Abra `src/components/RecipeRating.tsx`
2. Substitua as importações do Firebase pelas do JSON Server
3. Atualize as funções para usar `fetch()` em vez do Firestore

## 🌐 Deploy Online

### Opção 1: Render.com (Gratuito)

1. Crie uma conta em [render.com](https://render.com)
2. Conecte seu repositório GitHub
3. Configure como "Web Service"
4. Use o comando: `json-server db.json --host 0.0.0.0 --port $PORT`
5. Atualize a `API_URL` no componente para a URL do Render

### Opção 2: Railway (Gratuito)

1. Crie uma conta em [railway.app](https://railway.app)
2. Conecte seu repositório
3. Configure como "Web Service"
4. Use o mesmo comando do Render

### Opção 3: Heroku (Pago)

1. Crie uma conta no Heroku
2. Instale o Heroku CLI
3. Crie um `Procfile` com: `web: json-server db.json --host 0.0.0.0 --port $PORT`
4. Deploy com `git push heroku main`

## 🔧 Configuração Avançada

### Middleware para CORS

Crie um arquivo `server.js`:

```javascript
const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(router);

server.listen(3001, () => {
  console.log('JSON Server está rodando na porta 3001');
});
```

### Validação de Dados

```javascript
// Adicione validação antes de salvar
server.use((req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    const { totalRating, totalRatings, averageRating } = req.body;
    
    if (typeof totalRating !== 'number' || 
        typeof totalRatings !== 'number' || 
        typeof averageRating !== 'number') {
      return res.status(400).json({ error: 'Dados inválidos' });
    }
  }
  next();
});
```

## 🚨 Limitações

- **Não é um banco real**: Os dados são perdidos quando o servidor para
- **Sem autenticação**: Qualquer pessoa pode modificar os dados
- **Escalabilidade limitada**: Não suporta muitos usuários simultâneos
- **Sem backup automático**: Você precisa fazer backup manual dos dados

## ✅ Vantagens

- **Simples de configurar**: Apenas um comando
- **Rápido para desenvolvimento**: Não precisa de configuração complexa
- **Gratuito**: Não há custos
- **Flexível**: Fácil de customizar
- **API REST completa**: Suporta todos os métodos HTTP

## 🎯 Quando Usar

- ✅ **Desenvolvimento** e prototipagem
- ✅ **Projetos pequenos** com poucos usuários
- ✅ **Testes** e demonstrações
- ✅ **MVP** (Minimum Viable Product)

## 🚫 Quando NÃO Usar

- ❌ **Produção** com muitos usuários
- ❌ **Aplicações críticas** que precisam de confiabilidade
- ❌ **Projetos que precisam** de autenticação robusta
- ❌ **Aplicações que precisam** de backup automático

## 🔄 Migração para Firebase

Quando quiser migrar para o Firebase:

1. Configure o Firebase seguindo o `FIREBASE_SETUP.md`
2. Substitua o componente JSON Server pelo Firebase
3. Migre os dados existentes do `db.json` para o Firestore
4. Atualize as regras de segurança

## 📚 Recursos Adicionais

- [Documentação oficial do JSON Server](https://github.com/typicode/json-server)
- [Exemplos de uso](https://github.com/typicode/json-server#examples)
- [Middleware customizado](https://github.com/typicode/json-server#middleware)
- [Deploy no Render](https://render.com/docs/deploy-json-server)
