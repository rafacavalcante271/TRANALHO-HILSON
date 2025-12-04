import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService, cartService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productService.getById(id);
      setProduct(response.data.product);
    } catch (error) {
      setError('Produto não encontrado');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await cartService.addItem(product.id, quantity);
      setSuccess('Produto adicionado ao carrinho com sucesso!');
      setQuantity(1);
      
      // Limpar mensagem após 3 segundos
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Erro ao adicionar produto ao carrinho');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!product) return <div className="container">Produto não encontrado</div>;

  return (
    <div className="container">
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}
      
      <div className="product-detail">
        <div>
          <img 
            src={product.imagem_url || '/placeholder-image.jpg'} 
            alt={product.nome}
            className="product-detail-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x400?text=Produto+Sem+Imagem';
            }}
          />
        </div>
        
        <div className="product-detail-info">
          <h1>{product.nome}</h1>
          <div className="product-detail-price">
            R$ {product.preco.toFixed(2)}
          </div>
          <div style={{ margin: '1rem 0' }}>
            <strong>Categoria:</strong> {product.categoria_nome}
          </div>
          <div style={{ margin: '1rem 0' }}>
            <strong>Estoque:</strong> {product.estoque} unidades
          </div>
          <p className="product-detail-description">
            {product.descricao}
          </p>
          
          {product.estoque > 0 ? (
            <div>
              <div className="form-group">
                <label className="form-label">Quantidade:</label>
                <input
                  type="number"
                  min="1"
                  max={product.estoque}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="form-input"
                  style={{ width: '100px' }}
                />
              </div>
              <button 
                onClick={handleAddToCart}
                className="btn btn-primary"
                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
              >
                🛒 Adicionar ao Carrinho
              </button>
            </div>
          ) : (
            <div className="alert alert-error">
              Produto fora de estoque
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;