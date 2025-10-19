# 💬 React Frontend – Real-Time Chatbot & Admin Panel

This is the **React.js frontend** for a real-time chatbot application that supports communication between guest users and an admin. It includes:

- A floating chatbot widget for end-users.
- An admin dashboard to view users and manage chats in real-time.

## 🚀 Features

### 👥 Guest Users

- Floating chatbot interface with 💬 button.
- Messages are sent and received in real-time using Socket.IO.
- Anonymous guest identity is created and persisted via `localStorage`.
- Chat interface supports left/right message alignment.

### 🧑‍💼 Admin Panel

- Displays a list of all guest users.
- Initiates private chat windows for each user.
- Sends and receives messages in real-time.

## 🔧 Getting Started

### 1. Install dependencies

```bash
cd frontend-chatbot
npm install

### 2. Start the development server
npm start
```