const Order = require('../models/Order');
const Cart = require('../models/Cart');

const orderController = {
  async create(req, res) {
    try {
      const userId = req.user.id;

      // Buscar itens do carrinho
      const cartItems = await Cart.getUserCart(userId);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ error: 'Carrinho vazio' });
      }

      // Calcular total e preparar itens
      let total = 0;
      const itens = cartItems.map(item => {
        const itemTotal = item.preco * item.quantidade;
        total += itemTotal;

        return {
          produto_id: item.produto_id,
          quantidade: item.quantidade,
          preco: item.preco
        };
      });

      // Criar pedido
      const orderId = await Order.create({
        usuario_id: userId,
        itens,
        total
      });

      // Limpar carrinho
      await Cart.clearUserCart(userId);

      const order = await Order.findById(orderId);

      res.status(201).json({
        message: 'Pedido criado com sucesso',
        order
      });
    } catch (error) {
      console.error('Erro ao criar pedido:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getUserOrders(req, res) {
    try {
      const userId = req.user.id;
      const orders = await Order.findByUser(userId);

      res.json({ orders });
    } catch (error) {
      console.error('Erro ao buscar pedidos:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getOrderDetails(req, res) {
    try {
      const { orderId } = req.params;
      const userId = req.user.id;

      const order = await Order.findById(orderId, userId);

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      res.json({ order });
    } catch (error) {
      console.error('Erro ao buscar detalhes do pedido:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

module.exports = orderController;