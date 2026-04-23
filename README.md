# 🚀 Minicurso WebSocket

Projeto desenvolvido durante o **minicurso de WebSockets**, ministrado por [Moacir David](https://github.com/moacirdavidag), no evento **SertãoComp** do **IFPB - Campus Cajazeiras**.

---

## 📌 Sobre o projeto

Este projeto implementa um **chat em tempo real** utilizando WebSockets com **Socket.io**, permitindo que múltiplos usuários se conectem e troquem mensagens instantaneamente.

A aplicação é dividida em duas partes:

- 🖥️ **Frontend** (Next.js)  
- ⚙️ **Backend** (Node.js + Socket.io)

---

## 🛠️ Tecnologias utilizadas

### Frontend
- Next.js  
- React  
- TypeScript  
- Socket.io Client  

### Backend
- Node.js  
- Express  
- Socket.io  
- TypeScript  

---

## 📂 Estrutura do projeto
MinicursoWebSocket/
│
├── chat-websocket-sertaocomp/ # Frontend (Next.js)
│
└── websocket-server/ # Backend (Node.js + Socket.io)

---

## ⚙️ Como rodar o projeto

### 🔧 Pré-requisitos

Antes de tudo, você precisa ter instalado:

- Node.js (versão 18+ recomendada)  
- npm ou yarn  

---

## ▶️ 1. Rodar o backend

Abra um terminal e execute:

```bash
cd websocket-server
npm install
npm run dev
```
O servidor será iniciado em:

http://localhost:3001

## 💻 2. Rodar o frontend

Abra outro terminal e execute:

```bash
cd chat-websocket-sertaocomp
npm install
npm run dev
```

O frontend será iniciado em:

http://localhost:3000

📌 Observação

As pastas node_modules e .next não estão incluídas no repositório.

Para rodar o projeto corretamente, execute:
```bash
npm install
```
em cada parte do sistema (frontend e backend).
