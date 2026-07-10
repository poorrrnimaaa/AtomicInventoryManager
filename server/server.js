const express = require('express');
const dotenv = require('dotenv');
const http = require('http');                    
const { Server } = require('socket.io');        
const { Mutex } = require('async-mutex');
const cors = require('cors');                    
const connectDB = require('./db');
const Inventory = require('./models/Inventory');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors()); 
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});
connectDB();

const inventoryMutex = new Mutex();

//socket.io
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// GET API
app.get('/inventory', async (req, res) => {
  try {
    let item = await Inventory.findOne();

    if (!item) {
      item = await Inventory.create({
        product: "Laptop",
        stock: 20
      });
    }

    res.json({
      stock: item.stock
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
});
// POST API
app.post('/purchase', async (req, res) => {
  const release = await inventoryMutex.acquire(); 
  
  try {
    let item = await Inventory.findOne();
    
    if (!item) {
      item = new Inventory({ product: 'Laptop', stock: 20 });
      await item.save(); 
    }

    if (item.stock <= 0) {
      return res.status(400).json({ message: 'Out of stock!' });
    }

    item.stock--;
    await item.save();

    io.emit('stockUpdated', { stock: item.stock });

    res.status(200).json({ stock: item.stock });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    release(); 
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
