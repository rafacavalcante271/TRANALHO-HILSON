const db = require('../database/database');

class Product {
  static async create(productData) {
    const { nome, descricao, preco, estoque, imagem_url, categoria_id } = productData;
    
    const result = await db.runAsync(
      `INSERT INTO produtos (nome, descricao, preco, estoque, imagem_url, categoria_id) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nome, descricao, preco, estoque, imagem_url, categoria_id]
    );

    return result.id;
  }

  static async findAll() {
    return await db.allAsync(`
      SELECT p.*, c.nome as categoria_nome 
      FROM produtos p 
      LEFT JOIN categorias c ON p.categoria_id = c.id
      ORDER BY p.created_at DESC
    `);
  }

  static async findById(id) {
    return await db.getAsync(`
      SELECT p.*, c.nome as categoria_nome 
      FROM produtos p 
      LEFT JOIN categorias c ON p.categoria_id = c.id 
      WHERE p.id = ?
    `, [id]);
  }
}

module.exports = Product;