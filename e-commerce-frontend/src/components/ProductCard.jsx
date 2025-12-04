import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img 
        src={product.imagem_url || '/placeholder-image.jpg'} 
        alt={product.nome}
        className="product-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200?text=Produto+Sem+Imagem';
        }}
      />
      <div className="product-info">
        <h3 className="product-name">{product.nome}</h3>
        <p className="product-description">{product.descricao}</p>
        <div className="product-price">
          R$ {product.preco.toFixed(2)}
        </div>
        <div className="product-actions">
          <Link to={`/product/${product.id}`} className="btn btn-primary">
            Ver Detalhes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;