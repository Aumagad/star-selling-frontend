import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StarMap from './components/StarMap';
import OrderForm from './components/OrderForm';

function SuccessPage() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Paiement Réussi !</h1>
      <p>Votre commande a été traitée avec succès. Vous recevrez bientôt un e-mail avec votre certificat.</p>
    </div>
  );
}

function CancelPage() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Paiement Annulé</h1>
      <p>Votre paiement a été annulé. N'hésitez pas à réessayer.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', height: '100vh' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <StarMap />
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <Routes>
            <Route path="/" element={<OrderForm />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/cancel" element={<CancelPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
