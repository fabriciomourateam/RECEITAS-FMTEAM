# 🔥 Configuração do Firebase para Avaliações Online

## 📋 Passo a Passo para Configurar o Firebase

### 1. Criar Projeto no Firebase Console

1. Acesse [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Clique em "Criar um projeto"
3. Digite o nome do projeto (ex: "receitas-fm-team")
4. Clique em "Continuar"
5. Desative o Google Analytics se não precisar
6. Clique em "Criar projeto"

### 2. Ativar o Firestore Database

1. No menu lateral, clique em "Firestore Database"
2. Clique em "Criar banco de dados"
3. Escolha "Iniciar no modo de teste" (para desenvolvimento)
4. Escolha a localização mais próxima (ex: "us-central1")
5. Clique em "Ativar"

### 3. Configurar Regras de Segurança

1. Na aba "Regras", substitua as regras por:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir leitura e escrita nas avaliações de receitas
    match /recipe-ratings/{recipeId} {
      allow read, write: if true;
    }
  }
}
```

2. Clique em "Publicar"

### 4. Obter Configuração do Projeto

1. Clique na engrenagem (⚙️) ao lado de "Visão geral do projeto"
2. Selecione "Configurações do projeto"
3. Role para baixo até "Seus aplicativos"
4. Clique no ícone da web (</>)
5. Digite um nome para o app (ex: "receitas-web")
6. Clique em "Registrar app"
7. Copie a configuração que aparece

### 5. Atualizar o Arquivo de Configuração

1. Abra `src/lib/firebase.ts`
2. Substitua a configuração de exemplo pela sua configuração real:

```typescript
const firebaseConfig = {
  apiKey: "sua-api-key-real-aqui",
  authDomain: "seu-projeto-real.firebaseapp.com",
  projectId: "seu-projeto-real-id",
  storageBucket: "seu-projeto-real.appspot.com",
  messagingSenderId: "123456789",
  appId: "seu-app-id-real"
};
```

### 6. Testar a Funcionalidade

1. Execute `npm run dev`
2. Acesse uma receita e tente avaliar
3. Verifique no console do Firebase se os dados estão sendo salvos

## 🚀 Alternativas ao Firebase

### Opção 2: Supabase (PostgreSQL + API)
- **Vantagens**: Banco SQL real, mais controle, gratuito
- **Desvantagens**: Configuração mais complexa

### Opção 3: Backend Próprio
- **Vantagens**: Controle total, personalizável
- **Desvantagens**: Precisa de servidor, mais trabalho

### Opção 4: Vercel KV (Redis)
- **Vantagens**: Simples, integrado ao Vercel
- **Desvantagens**: Limitado, mais caro

## 🔒 Segurança em Produção

Para produção, atualize as regras do Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /recipe-ratings/{recipeId} {
      // Permitir leitura para todos
      allow read: if true;
      
      // Permitir escrita apenas com autenticação
      allow write: if request.auth != null;
      
      // Validar dados
      allow create, update: if 
        request.resource.data.recipeId is string &&
        request.resource.data.recipeName is string &&
        request.resource.data.totalRating is number &&
        request.resource.data.totalRatings is number &&
        request.resource.data.averageRating is number;
    }
  }
}
```

## 📱 Funcionalidades Implementadas

✅ **Avaliações salvas online** no Firestore  
✅ **Fallback para localStorage** se o Firebase falhar  
✅ **Sistema de usuários únicos** com IDs gerados  
✅ **Média das avaliações** calculada automaticamente  
✅ **Prevenção de avaliações duplicadas** por usuário  
✅ **Indicador visual** de status online  
✅ **Loading states** e feedback visual  

## 🎯 Próximos Passos

1. Configure o Firebase seguindo os passos acima
2. Teste as avaliações
3. Considere adicionar autenticação de usuários
4. Implemente notificações em tempo real
5. Adicione analytics das avaliações
