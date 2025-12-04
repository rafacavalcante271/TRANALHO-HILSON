const db = require('../database/database');

class Cart {
  static async addItem(userId, productId, quantidade) {
    // Verificar se item já existe no carrinho
    const existingItem = await db.getAsync(
      'SELECT id, quantidade FROM carrinho WHERE usuario_id = ? AND produto_id = ?',
      [userId, productId]
    );

    if (existingItem) {
      // Atualizar quantidade
      const newQuantity = existingItem.quantidade + quantidade;
      await db.runAsync(
        'UPDATE carrinho SET quantidade = ? WHERE id = ?',
        [newQuantity, existingItem.id]
      );
      return existingItem.id;
    } else {
      // Adicionar novo item
      const result = await db.runAsync(
        'INSERT INTO carrinho (usuario_id, produto_id, quantidade) VALUES (?, ?, ?)',
        [userId, productId, quantidade]
      );
      return result.id;
    }
  }

  static async getUserCart(userId) {
    return await db.allAsync(`
      SELECT c.id, c.produto_id, c.quantidade, p.nome, p.preco, p.imagem_url, p.estoque
      FROM carrinho c
      JOIN produtos p ON c.produto_id = p.id
      WHERE c.usuario_id = ?
    `, [userId]);
  }

  static async removeItem(userId, itemId) {
    const result = await db.runAsync(
      'DELETE FROM carrinho WHERE id = ? AND usuario_id = ?',
      [itemId, userId]
    );
    return result.changes > 0;
  }

  static async clearUserCart(userId) {
    await db.runAsync('DELETE FROM carrinho WHERE usuario_id = ?', [userId]);
  }

  static async updateItemQuantity(userId, itemId, quantidade) {
    if (quantidade <= 0) {
      await this.removeItem(userId, itemId);
      return true;
    }

    const result = await db.runAsync(
      'UPDATE carrinho SET quantidade = ? WHERE id = ? AND usuario_id = ?',
      [quantidade, itemId, userId]
    );
    return result.changes > 0;
  }
}

module.exports = Cart;