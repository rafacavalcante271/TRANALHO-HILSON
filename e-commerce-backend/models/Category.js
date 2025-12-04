const db = require('../database/database');

class Category {
  static async create(categoryData) {
    const { nome, descricao } = categoryData;
    
    const result = await db.runAsync(
      'INSERT INTO categorias (nome, descricao) VALUES (?, ?)',
      [nome, descricao]
    );

    return result.id;
  }

  static async findAll() {
    return await db.allAsync(`
      SELECT c.*, COUNT(p.id) as total_produtos 
      FROM categorias c 
      LEFT JOIN produtos p ON c.id = p.categoria_id 
      GROUP BY c.id 
      ORDER BY c.nome
    `);
  }

  static async findById(id) {
    return await db.getAsync('SELECT * FROM categorias WHERE id = ?', [id]);
  }

  static async update(id, categoryData) {
    const { nome, descricao } = categoryData;
    
    const result = await db.runAsync(
      'UPDATE categorias SET nome = ?, descricao = ? WHERE id = ?',
      [nome, descricao, id]
    );

    return result.changes > 0;
  }

  static async delete(id) {
    // Verificar se existem produtos usando esta categoria
    const products = await db.allAsync(
      'SELECT id FROM produtos WHERE categoria_id = ?',
      [id]
    );

    if (products.length > 0) {
      throw new Error('Não é possível excluir categoria com produtos associados');
    }

    const result = await db.runAsync('DELETE FROM categorias WHERE id = ?', [id]);
    return result.changes > 0;
  }
}

module.exports = Category;