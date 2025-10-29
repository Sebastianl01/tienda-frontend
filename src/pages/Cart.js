import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Trash2 } from 'lucide-react';

function Cart({ cart, updateQuantity, removeFromCart, user, logout }) {
  const navigate = useNavigate();

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (cart.length === 0) {
    return (
      <div>
        <header className="header">
          <div className="header-content">
            <button className="icon-button" onClick={() => navigate(-1)}>
              <ArrowLeft size={24} />
            </button>
            <h1 className="header-title">Carrito</h1>
            <div></div>
          </div>
        </header>

        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>Tu carrito está vacío</h2>
          <p style={{ marginBottom: '20px' }}>¡Agrega productos para comenzar a comprar!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Ver Productos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <div className="header-content">
          <button className="icon-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="header-title">Carrito ({cart.length})</h1>
          <div></div>
        </div>
      </header>

      <div className="cart-container">
        {cart.map(item => (
          <div key={item._id} className="cart-item">
            <img
              src={item.image}
              alt={item.name}
              className="cart-item-image"
            />
            <div className="cart-item-info">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-price">
                ${item.price.toLocaleString()} x {item.quantity}
              </p>
              <p style={{ fontWeight: 'bold', color: '#667eea', marginTop: '5px' }}>
                Total: ${(item.price * item.quantity).toLocaleString()}
              </p>

              <div className="quantity-controls">
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                >
                  <Minus size={16} />
                </button>
                <span style={{ fontWeight: 'bold', minWidth: '30px', textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                >
                  <Plus size={16} />
                </button>
                <button
                  style={{
                    marginLeft: 'auto',
                    background: 'none',
                    border: 'none',
                    color: '#ff4757',
                    cursor: 'pointer',
                    padding: '5px'
                  }}
                  onClick={() => removeFromCart(item._id)}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <span>Total:</span>
          <span style={{ color: '#667eea' }}>${calculateTotal().toLocaleString()}</span>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/checkout')}
        >
          Proceder al Pago
        </button>
      </div>
    </div>
  );
}

export default Cart;