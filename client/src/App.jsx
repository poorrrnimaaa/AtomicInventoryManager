import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from "axios";

const BACKEND_URL = "http://localhost:5000";
const socket = io(BACKEND_URL);

export default function InventoryApp() {
  const [stock, setStock] = useState(null);

  useEffect(() => {
    //Initial GET 
    axios
      .get(`${BACKEND_URL}/inventory`)
      .then((response) => {
        setStock(response.data.stock);
      })
      .catch((err) => console.error("Error fetching stock:", err));

    socket.on("stockUpdated", (data) => {
      setStock(data.stock);
    });
    return () => {
      socket.off("stockUpdated");
    };
  }, []);

  // Purchase Button
  const makePurchase = async () => {
    try {
      await axios.post(`${BACKEND_URL}/purchase`);    
    } catch (err) {
      console.error("Error making purchase:", err);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <div style={{ border: '2px solid #000', padding: '20px', textAlign: 'center', width: '200px' }}>
        <h2>Laptop</h2>
        <p>Stock</p>
        
        <h1>{stock !== null ? stock : '...'}</h1>

        <button 
          onClick={makePurchase} 
          disabled={stock === 0} 
          style={{ 
            padding: '10px 20px', 
            cursor: stock === 0 ? 'not-allowed' : 'pointer',
            backgroundColor: stock === 0 ? '#ccc' : '#f0f0f0' 
          }}
        >
          {stock === 0 ? "Out of Stock" : "Purchase"}
        </button>
      </div>
    </div>
  );
}
