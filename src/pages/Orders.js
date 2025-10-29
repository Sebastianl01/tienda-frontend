import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Orders({ user, logout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (location.state?.success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = JSON.parse(localStorage.getItem('userInfo')).token;
      const { data } = await axios.get(`${API_URL}/orders/myorders`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pendiente':
        return '#f39c12';
      case 'Procesando':
        return '#3498db';
      case 'Enviado':
        return '#9b59b6';
      case 'Entregado':
        return '#2ecc71';
      case 'Cancelado':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  if (loading) {
    return <div className="loading">Cargando pedidos...</div>;
  }

  return (
    <div style={{ paddingBottom: '80px' }}>
      <header className="header">
        <div className="header-content">
          <button className="icon-button" onClick={() => navigate('/')}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="header-title">Mis Pedidos</h1>
          <div></div>
        </div>
      </header>

      {showSuccess && (
        <div className="success-message">
          ✓ ¡Pago procesado exitosamente! Tu pedido ha sido registrado.
        </div>
      )}

      <div style={{ padding: '20px' }}>
        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>No tienes pedidos</h2>
            <p style={{ marginBottom: '20px' }}>¡Realiza tu primera compra!</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Ver Productos
            </button>
          </div>
        ) : (
          orders.map(order => (
            <div key={order._id} style={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '15px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Pedido #{order._id.slice(-8)}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                    {new Date(order.createdAt).toLocaleDateString('es-CO', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
                <span style={{
                  background: getStatusColor(order.status),
                  color: 'white',
                  padding: '5px 12px',
                  borderRadius: '15px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {order.status}
                </span>
              </div>

              <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '15px' }}>
                {order.items.map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    gap: '10px',
                    marginBottom: '10px',
                    alignItems: 'center'
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '50px',
                        height: '50px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        ${item.price.toLocaleString()} x {item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                borderTop: '1px solid #f0f0f0',
                paddingTop: '15px',
                marginTop: '10px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ fontWeight: '600' }}>Total:</span>
                  <span style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: '#667eea'
                  }}>
                    ${order.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{
                background: '#f8f9fa',
                padding: '12px',
                borderRadius: '8px',
                marginTop: '15px',
                fontSize: '13px'
              }}>
                <div style={{ fontWeight: '600', marginBottom: '5px' }}>
                  📍 Dirección de envío:
                </div>
                <div style={{ color: '#666' }}>
                  {order.shippingAddress.address}, {order.shippingAddress.city}
                </div>
                <div style={{ color: '#666', marginTop: '5px' }}>
                  📞 {order.shippingAddress.phone}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;