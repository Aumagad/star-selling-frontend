
import React, { useState } from 'react';
import axios from 'axios';

function OrderForm() {
  const [customerName, setCustomerName] = useState('');
  const [starName, setStarName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post('http://localhost:5000/api/commandes', {
        customerName,
        starName,
        customerEmail,
      });
      window.location.href = response.data.url; // Redirect to Stripe Checkout
    } catch (error) {
      console.error('Error creating order:', error);
      setMessage('Erreur lors de la création de la commande. Veuillez réessayer.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Nommez une Étoile</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="customerName">Votre Nom:</label>
          <input
            type="text"
            id="customerName"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="starName">Nom de l'Étoile:</label>
          <input
            type="text"
            id="starName"
            value={starName}
            onChange={(e) => setStarName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="customerEmail">Votre Email:</label>
          <input
            type="email"
            id="customerEmail"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <button type="submit"
          style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            cursor: 'pointer',
            width: '100%'
          }}
        >
          Procéder au Paiement
        </button>
      </form>
      {message && <p style={{ color: 'red' }}>{message}</p>}
    </div>
  );
}

export default OrderForm;


