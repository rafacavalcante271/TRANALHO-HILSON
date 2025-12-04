const Cart = require('../models/Cart');
const Product = require('../models/Product');

const cartController = {
  async addItem(req, res) {
    try {
      const { productId, quantidade } = req.body;
      const userId = req.user.id;

      // Verificar se produto existe e tem estoque
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      if (product.estoque < quantidade) {
        return res.status(400).json({ error: 'Estoque insuficiente' });
      }

      await Cart.addItem(userId, productId, quantidade);
      const cartItems = await Cart.getUserCart(userId);

      res.json({
        message: 'Item adicionado ao carrinho',
        cart: cartItems
      });
    } catch (error) {
      console.error('Erro ao adicionar item ao carrinho:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getCart(req, res) {
    try {
      const userId = req.user.id;
      const cartItems = await Cart.getUserCart(userId);

      res.json({ cart: cartItems });
    } catch (error) {
      console.error('Erro ao buscar carrinho:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async removeItem(req, res) {
    try {
      const { itemId } = req.params;
      const userId = req.user.id;

      const removed = await Cart.removeItem(userId, itemId);

      if (!removed) {
        return res.status(404).json({ error: 'Item não encontrado no carrinho' });
      }

      const cartItems = await Cart.getUserCart(userId);
      res.json({ 
        message: 'Item removido do carrinho',
        cart: cartItems
      });
    } catch (error) {
      console.error('Erro ao remover item do carrinho:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async updateItemQuantity(req, res) {
    try {
      const { itemId } = req.params;
      const { quantidade } = req.body;
      const userId = req.user.id;

      if (typeof quantidade !== 'number' || quantidade < 0) {
        return res.status(400).json({ error: 'Quantidade deve ser um número não negativo' });
      }

      await Cart.updateItemQuantity(userId, itemId, quantidade);
      const cartItems = await Cart.getUserCart(userId);

      res.json({
        message: 'Quantidade atualizada',
        cart: cartItems
      });
    } catch (error) {
      console.error('Erro ao atualizar quantidade:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async clearCart(req, res) {
    try {
      const userId = req.user.id;
      await Cart.clearUserCart(userId);

      res.json({ message: 'Carrinho esvaziado com sucesso' });
    } catch (error) {
      console.error('Erro ao esvaziar carrinho:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

module.exports = cartController;