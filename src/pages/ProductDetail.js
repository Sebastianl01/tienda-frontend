import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Plus, Minus } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function ProductDetail({ cart, addToCart, user, logout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/products/${id}`);
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar producto:', error);
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return <div className="loading">Cargando producto...</div>;
  }

  if (!product) {
    return <div className="error">Producto no encontrado</div>;
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div style={{ paddingBottom: '100px' }}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <button className="icon-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="header-title">Detalle</h1>
          <button className="icon-button" onClick={() => navigate('/cart')}>
            <ShoppingCart size={24} />
            {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          </button>
        </div>
      </header>

      {/* Product Image */}
      <div style={{ background: 'white' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover' }}
        />
      </div>

      {/* Product Info */}
      <div style={{ padding: '20px', background: 'white', marginTop: '10px' }}>
        {discount > 0 && (
          <span style={{
            background: '#ff4757',
            color: 'white',
            padding: '5px 10px',
            borderRadius: '5px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            -{discount}%
          </span>
        )}
        
        <h1 style={{ fontSize: '24px', marginTop: '10px', marginBottom: '10px' }}>
          {product.name}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
          <span style={{ fontSize: '28px', color: '#667eea', fontWeight: 'bold' }}>
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '18px' }}>
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px', fontSize: '14px', color: '#666' }}>
          <div>⭐ {product.rating.toFixed(1)} ({product.reviews} reseñas)</div>
          <div>•</div>
          <div>{product.sold} vendidos</div>
        </div>

        {product.stock > 0 ? (
          <div style={{ color: '#2ecc71', fontSize: '14px', marginBottom: '15px' }}>
            ✓ {product.stock} disponibles
          </div>
        ) : (
          <div style={{ color: '#ff4757', fontSize: '14px', marginBottom: '15px' }}>
            ✗ Agotado
          </div>
        )}

        <div style={{ padding: '15px', background: '#f5f5f5', borderRadius: '10px', marginBottom: '20px' }}>
          <div style={{ fontWeight: '600', marginBottom: '5px' }}>Categoría</div>
          <div style={{ color: '#667eea' }}>{product.category}</div>
        </div>

        <h3 style={{ fontSize: '18px', marginBottom: '10px', fontWeight: '600' }}>
          Descripción
        </h3>
        <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>
          {product.description}
        </p>

        {/* Quantity Selector */}
        {product.stock > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontWeight: '600', marginBottom: '10px' }}>Cantidad</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <button
                onClick={decrementQuantity}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '2px solid #667eea',
                  background: 'white',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Minus size={20} color="#667eea" />
              </button>
              <span style={{ fontSize: '20px', fontWeight: 'bold', minWidth: '30px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                onClick={incrementQuantity}
                disabled={quantity >= product.stock}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '2px solid #667eea',
                  background: quantity >= product.stock ? '#e0e0e0' : 'white',
                  borderRadius: '10px',
                  cursor: quantity >= product.stock ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Plus size={20} color={quantity >= product.stock ? '#999' : '#667eea'} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#2ecc71',
          color: 'white',
          padding: '15px 30px',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          zIndex: 1000
        }}>
          ✓ Agregado al carrito
        </div>
      )}

      {/* Add to Cart Button */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '20px',
        background: 'white',
        boxShadow: '0 -2px 10px rgba(0,0,0,0.1)'
      }}>
        <button
          className="btn btn-primary"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          style={{
            opacity: product.stock === 0 ? 0.5 : 1,
            cursor: product.stock === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          {product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;