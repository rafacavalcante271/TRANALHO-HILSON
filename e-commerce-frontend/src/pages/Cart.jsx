import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartService, orderService } from '../services/api';
import CartItem from '../components/CartItem';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (user) {
      loadCart();
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  const loadCart = async () => {
    try {
      const response = await cartService.getCart();
      setCartItems(response.data.cart);
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    try {
      await cartService.updateQuantity(itemId, newQuantity);
      loadCart(); // Recarregar carrinho
    } catch (error) {
      console.error('Erro ao atualizar quantidade:', error);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await cartService.removeItem(itemId);
      loadCart(); // Recarregar carrinho
    } catch (error) {
      console.error('Erro ao remover item:', error);
    }
  };

  const handleCheckout = async () => {
    try {
      setProcessing(true);
      await orderService.create();
      setCartItems([]);
      alert('Pedido realizado com sucesso!');
      navigate('/orders');
    } catch (error) {
      console.error('Erro ao finalizar pedido:', error);
      alert('Erro ao finalizar pedido. Tente novamente.');
    } finally {
      setProcessing(false);
    }
  };

  const total = cartItems.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem' }}>Meu Carrinho</h1>
      
      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>Seu carrinho está vazio</h3>
          <p style={{ margin: '1rem 0' }}>Adicione alguns produtos incríveis!</p>
          <button 
            onClick={() => navigate('/')}
            className="btn btn-primary"
          >
            Continuar Comprando
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveItem}
              />
            ))}
          </div>
          
          <div className="cart-total">
            <h2>Total do Pedido</h2>
            <div className="total-price">
              R$ {total.toFixed(2)}
            </div>
            <button 
              onClick={handleCheckout}
              disabled={processing}
              className="btn btn-success"
              style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
            >
              {processing ? 'Processando...' : 'Finalizar Pedido'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;