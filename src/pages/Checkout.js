import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Checkout({ user, cart, clearCart, logout }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    address: user.address || '',
    city: '',
    phone: user.phone || ''
  });

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = JSON.parse(localStorage.getItem('userInfo')).token;

      const orderData = {
        items: cart.map(item => ({
          product: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        shippingAddress,
        totalAmount: calculateTotal()
      };

      await axios.post(`${API_URL}/orders`, orderData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // Simular procesamiento de pago
      setTimeout(() => {
        clearCart();
        navigate('/orders', { state: { success: true } });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al procesar el pedido');
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/');
    return null;
  }

  return (
    <div>
      <header className="header">
        <div className="header-content">
          <button className="icon-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="header-title">Finalizar Compra</h1>
          <div></div>
        </div>
      </header>

      <div style={{ padding: '20px', paddingBottom: '100px' }}>
        {error && <div className="error">{error}</div>}

        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px', fontWeight: '600' }}>
            Resumen del Pedido
          </h2>
          {cart.map(item => (
            <div key={item._id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <div>
                <div style={{ fontWeight: '500' }}>{item.name}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  ${item.price.toLocaleString()} x {item.quantity}
                </div>
              </div>
              <div style={{ fontWeight: 'bold', color: '#667eea' }}>
                ${(item.price * item.quantity).toLocaleString()}
              </div>
            </div>
          ))}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '15px',
            fontSize: '20px',
            fontWeight: 'bold'
          }}>
            <span>Total:</span>
            <span style={{ color: '#667eea' }}>${calculateTotal().toLocaleString()}</span>
          </div>
        </div>

        <div style={{ background: 'white', padding: '20px', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px', fontWeight: '600' }}>
            Información de Envío
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Dirección Completa *</label>
              <input
                type="text"
                name="address"
                className="form-input"
                value={shippingAddress.address}
                onChange={handleChange}
                required
                placeholder="Calle 123 #45-67, Apto 301"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Ciudad *</label>
              <input
                type="text"
                name="city"
                className="form-input"
                value={shippingAddress.city}
                onChange={handleChange}
                required
                placeholder="Ej: Cali"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono de Contacto *</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                value={shippingAddress.phone}
                onChange={handleChange}
                required
                placeholder="3001234567"
              />
            </div>

            <div style={{
              background: '#f0f8ff',
              padding: '15px',
              borderRadius: '10px',
              marginTop: '20px',
              marginBottom: '20px'
            }}>
              <div style={{ fontWeight: '600', marginBottom: '5px', color: '#667eea' }}>
                💳 Método de Pago
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                Pago contra entrega (simulado)
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? '⏳ Procesando Pago...' : '✓ Confirmar Compra'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Checkout;