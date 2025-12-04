const express = require('express');
const db = require('../database/database');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const categories = await db.allAsync(`
      SELECT c.*, COUNT(p.id) as total_produtos 
      FROM categorias c 
      LEFT JOIN produtos p ON c.id = p.categoria_id 
      GROUP BY c.id 
      ORDER BY c.nome
    `);
    res.json({ categories });
  } catch (error) {
    console.error('Erro ao buscar categorias:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

module.exports = router;