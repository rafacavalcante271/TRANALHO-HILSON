const express = require('express');
const db = require('../database/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

// Adicionar item ao carrinho
router.post('/items', async (req, res) => {
  try {
    const { productId, quantidade } = req.body;
    const userId = req.user.id;

    // Verificar se produto existe
    const product = await db.getAsync('SELECT * FROM produtos WHERE id = ?', [productId]);
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    // Adicionar ao carrinho
    await db.runAsync(
      `INSERT OR REPLACE INTO carrinho (usuario_id, produto_id, quantidade) 
       VALUES (?, ?, COALESCE((SELECT quantidade FROM carrinho WHERE usuario_id = ? AND produto_id = ?), 0) + ?)`,
      [userId, productId, userId, productId, quantidade]
    );

    const cartItems = await db.allAsync(`
      SELECT c.id, c.produto_id, c.quantidade, p.nome, p.preco, p.imagem_url
      FROM carrinho c
      JOIN produtos p ON c.produto_id = p.id
      WHERE c.usuario_id = ?
    `, [userId]);

    res.json({
      message: 'Item adicionado ao carrinho',
      cart: cartItems
    });
  } catch (error) {
    console.error('Erro ao adicionar item ao carrinho:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Buscar carrinho do usuário
router.get('/', async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await db.allAsync(`
      SELECT c.id, c.produto_id, c.quantidade, p.nome, p.preco, p.imagem_url, p.estoque
      FROM carrinho c
      JOIN produtos p ON c.produto_id = p.id
      WHERE c.usuario_id = ?
    `, [userId]);

    res.json({ cart: cartItems });
  } catch (error) {
    console.error('Erro ao buscar carrinho:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

module.exports = router;