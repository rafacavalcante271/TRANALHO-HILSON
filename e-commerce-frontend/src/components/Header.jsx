import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartService } from '../services/api';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user) {
      loadCartCount();
    }
  }, [user]);

  const loadCartCount = async () => {
    try {
      const response = await cartService.getCart();
      const totalItems = response.data.cart.reduce((total, item) => total + item.quantidade, 0);
      setCartCount(totalItems);
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            🛍️ Ecommerce Training
          </Link>
          
          <nav className="nav">
            <Link to="/" className="nav-link">
              Home
            </Link>
            
            {user ? (
              <>
                <Link to="/cart" className="nav-link">
                  Carrinho <span className="cart-count">{cartCount}</span>
                </Link>
                <Link to="/orders" className="nav-link">
                  Meus Pedidos
                </Link>
                <Link to="/profile" className="nav-link">
                  {user.nome}
                </Link>
                <button 
                  onClick={handleLogout}
                  className="btn btn-outline"
                  style={{ color: 'white', borderColor: 'white' }}
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">
                  Login
                </Link>
                <Link to="/register" className="nav-link">
                  Cadastrar
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;