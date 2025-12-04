import React from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const handleIncrease = () => {
    onUpdateQuantity(item.id, item.quantidade + 1);
  };

  const handleDecrease = () => {
    if (item.quantidade > 1) {
      onUpdateQuantity(item.id, item.quantidade - 1);
    }
  };

  const handleRemove = () => {
    onRemove(item.id);
  };

  const subtotal = item.preco * item.quantidade;

  return (
    <div className="cart-item">
      <img 
        src={item.imagem_url || '/placeholder-image.jpg'} 
        alt={item.nome}
        className="cart-item-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/80x80?text=Imagem';
        }}
      />
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.nome}</h4>
        <div className="cart-item-price">
          R$ {item.preco.toFixed(2)} cada
        </div>
        <div>Subtotal: R$ {subtotal.toFixed(2)}</div>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button 
            className="quantity-btn" 
            onClick={handleDecrease}
            disabled={item.quantidade <= 1}
          >
            -
          </button>
          <span>{item.quantidade}</span>
          <button className="quantity-btn" onClick={handleIncrease}>
            +
          </button>
        </div>
        <button 
          className="btn btn-danger"
          onClick={handleRemove}
        >
          Remover
        </button>
      </div>
    </div>
  );
};

export default CartItem;