# 💻 ExpenseControl Frontend

Frontend da aplicação **ExpenseControl**, desenvolvido em **React + TypeScript** utilizando **Vite**.

---

## 🧰 Tecnologias

- React 18
- TypeScript
- Vite
- Axios
- React Router DOM
- CSS puro (sem libs externas)

---

## 📁 Estrutura do Projeto

```
src
│
├── api
│   ├── http.ts
│   ├── categories.api.ts
│   ├── people.api.ts
│   └── transactions.api.ts
│
├── pages
│   ├── CategoriesPage.tsx
│   ├── PeoplePage.tsx
│   └── TransactionsPage.tsx
│
├── styles
│   ├── table.css
│   └── form.css
│
├── types
│   └── models.ts
│
├── App.tsx
├── AppRoutes.tsx
└── main.tsx
```

---

## 🚀 Como rodar o projeto

### 🔧 Pré-requisitos

- Node.js 18+
- NPM ou Yarn

---

### ▶️ Instalação

```bash
npm install
```

ou

```bash
yarn
```

---

### ▶️ Executar

```bash
npm run dev
```

Aplicação disponível em:

```
http://localhost:5173
```

---

## 🔌 Comunicação com API

O frontend consome a API configurada em:

```
src/api/http.ts
```

Exemplo:

```ts
import axios from 'axios'

export const http = axios.create({
  baseURL: 'https://localhost:7024/api',
})
```

⚠️ Certifique-se que o backend esteja rodando e com **CORS habilitado**.

---

## 📋 Funcionalidades

✔ Listar categorias  
✔ Criar categorias  
✔ Listar pessoas  
✔ Criar pessoas  
✔ Listar transações  
✔ Criar receitas e despesas  

---

## 🎨 UI / UX

- Tabelas zebradas para melhor leitura
- Inputs numéricos sem spinner
- Layout simples e direto
- Feedback de erro e loading

---

## 👨‍💻 Autor

Matheus Gabriel
