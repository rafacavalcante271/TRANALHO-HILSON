import React, { useState, useEffect } from 'react';
import { orderService } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await orderService.getUserOrders();
      setOrders(response.data.orders);
    } catch (error) {
      setError('Erro ao carregar pedidos');
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pendente':
        return 'status-pendente';
      case 'processando':
        return 'status-processando';
      case 'entregue':
        return 'status-entregue';
      default:
        return 'status-pendente';
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem' }}>Meus Pedidos</h1>
      
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>Nenhum pedido encontrado</h3>
          <p style={{ margin: '1rem 0' }}>Faça seu primeiro pedido!</p>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Pedido #{order.id}</h3>
                  <small>
                    {new Date(order.created_at).toLocaleDateString('pt-BR')} - 
                    {new Date(order.created_at).toLocaleTimeString('pt-BR')}
                  </small>
                </div>
                <span className={`order-status ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>Total: R$ {order.total.toFixed(2)}</strong>
                  <br />
                  <small>{order.total_itens} itens</small>
                </div>
                <button 
                  className="btn btn-outline"
                  onClick={() => {/* Implementar visualização de detalhes */}}
                >
                  Ver Detalhes
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;