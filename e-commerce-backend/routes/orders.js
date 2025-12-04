const express = require('express');
const db = require('../database/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

// Criar pedido
router.post('/', async (req, res) => {
  try {
    const userId = req.user.id;

    // Buscar itens do carrinho
    const cartItems = await db.allAsync(`
      SELECT c.produto_id, c.quantidade, p.preco, p.nome
      FROM carrinho c
      JOIN produtos p ON c.produto_id = p.id
      WHERE c.usuario_id = ?
    `, [userId]);
    
    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Carrinho vazio' });
    }

    // Calcular total
    const total = cartItems.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);

    // Criar pedido
    const orderResult = await db.runAsync(
      'INSERT INTO pedidos (usuario_id, total, status) VALUES (?, ?, ?)',
      [userId, total, 'pendente']
    );

    const orderId = orderResult.id;

    // Adicionar itens do pedido
    for (const item of cartItems) {
      await db.runAsync(
        'INSERT INTO pedido_itens (pedido_id, produto_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)',
        [orderId, item.produto_id, item.quantidade, item.preco]
      );

      // Atualizar estoque
      await db.runAsync(
        'UPDATE produtos SET estoque = estoque - ? WHERE id = ?',
        [item.quantidade, item.produto_id]
      );
    }

    // Limpar carrinho
    await db.runAsync('DELETE FROM carrinho WHERE usuario_id = ?', [userId]);

    res.status(201).json({
      message: 'Pedido criado com sucesso',
      orderId
    });
  } catch (error) {
    console.error('Erro ao criar pedido:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

module.exports = router;