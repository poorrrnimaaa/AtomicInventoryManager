# Real-Time Atomic Inventory Manager

A full-stack inventory management application that demonstrates **atomic inventory updates**, **real-time synchronization**, and **concurrent client handling** using React, Express, MongoDB, Socket.io, and async-mutex.

---

## Features

- Real-time inventory updates using Socket.io
- Atomic purchase operations using async-mutex
- Prevents race conditions during concurrent purchases
- MongoDB database for persistent inventory storage
- React frontend with live stock updates
- Purchase button automatically disables when stock reaches zero
- Automatic synchronization across all connected clients

---

## Tech Stack

### Frontend
- React
- Axios
- Socket.io Client

### Backend
- Node.js
- Express.js
- Socket.io
- MongoDB Atlas
- Mongoose
- async-mutex

---

## Project Structure

```
Atomic-Inventory-Manager/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Atomic-Inventory-Manager.git
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the **server** folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 5. Start the backend

```bash
cd server
node server.js
```

### 6. Start the frontend

```bash
cd client
npm run dev
```

### 7. Open the application

```
http://localhost:5173
```

---

## How It Works

1. The React frontend fetches the current inventory from the backend.
2. Users purchase an item by clicking the **Purchase** button.
3. The backend uses **async-mutex** to ensure only one purchase operation executes at a time.
4. The updated stock is saved in MongoDB.
5. Socket.io broadcasts the latest inventory to all connected clients.
6. Every connected client updates instantly without refreshing the page.

---

## Assignment Requirements Covered

- Express.js backend
- React frontend
- MongoDB database
- WebSocket communication using Socket.io
- Atomic inventory updates using async-mutex
- Prevention of race conditions
- Live stock synchronization across multiple clients
- Automatic UI updates without page refresh

---

## Author

**Poornima**

GitHub: https://github.com/poorrrnimaaa

LinkedIn: https://www.linkedin.com/in/poornimadeveloper