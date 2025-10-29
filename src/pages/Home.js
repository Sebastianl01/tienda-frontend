import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, LogOut } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Home({ user, cart, addToCart, logout }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Electrónica', 'Ropa', 'Hogar', 'Deportes', 'Juguetes', 'Belleza', 'Alimentos', 'Libros', 'Otros'];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/products`);
      setProducts(data);
      setFilteredProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Cargando productos...</div>;
  }

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="header-title">🛍️ Tienda</h1>
          <div className="header-actions">
            <button className="icon-button" onClick={() => navigate('/cart')}>
              <ShoppingCart size={24} />
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </button>
            <button className="icon-button" onClick={() => navigate('/profile')}>
              <User size={24} />
            </button>
            <button className="icon-button" onClick={handleLogout}>
              <LogOut size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="search-bar">
        <div style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '15px', top: '12px', color: '#999' }} size={20} />
          <input
            type="text"
            className="form-input"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '45px' }}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="categories">
        {categories.map(category => (
          <button
            key={category}
            className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="products-section">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <p>No se encontraron productos</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div
                key={product._id}
                className="product-card"
                onClick={() => navigate(`/product/${product._id}`)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <div>
                    <span className="product-price">${product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="product-original-price">
                        ${product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="product-rating">
                    ⭐ {product.rating.toFixed(1)} ({product.reviews})
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                    {product.sold} vendidos
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <Link to="/" className="nav-item active">
          <ShoppingCart size={24} />
          <span>Tienda</span>
        </Link>
        <Link to="/orders" className="nav-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
          </svg>
          <span>Pedidos</span>
        </Link>
        <Link to="/profile" className="nav-item">
          <User size={24} />
          <span>Perfil</span>
        </Link>
      </nav>
    </div>
  );
}

export default Home;