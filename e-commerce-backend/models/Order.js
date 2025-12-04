const db = require('../database/database');

class Order {
  static async create(orderData) {
    const { usuario_id, itens, total } = orderData;

    return new Promise((resolve, reject) => {
      db.serialize(async () => {
        try {
          db.run('BEGIN TRANSACTION');

          // Criar pedido
          db.run(
            'INSERT INTO pedidos (usuario_id, total, status) VALUES (?, ?, ?)',
            [usuario_id, total, 'pendente'],
            async function(err) {
              if (err) {
                db.run('ROLLBACK');
                reject(err);
                return;
              }

              const orderId = this.lastID;

              // Adicionar itens do pedido
              for (const item of itens) {
                db.run(
                  `INSERT INTO pedido_itens (pedido_id, produto_id, quantidade, preco_unitario) 
                   VALUES (?, ?, ?, ?)`,
                  [orderId, item.produto_id, item.quantidade, item.preco]
                );

                // Atualizar estoque
                db.run(
                  'UPDATE produtos SET estoque = estoque - ? WHERE id = ?',
                  [item.quantidade, item.produto_id]
                );
              }

              db.run('COMMIT');
              resolve(orderId);
            }
          );
        } catch (error) {
          db.run('ROLLBACK');
          reject(error);
        }
      });
    });
  }

  static async findByUser(userId) {
    return await db.allAsync(`
      SELECT p.*, 
             COUNT(pi.id) as total_itens
      FROM pedidos p
      LEFT JOIN pedido_itens pi ON p.id = pi.pedido_id
      WHERE p.usuario_id = ?
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `, [userId]);
  }

  static async findById(orderId, userId = null) {
    let query = `
      SELECT p.*, 
             pi.id as item_id, pi.produto_id, pi.quantidade, pi.preco_unitario,
             prod.nome as produto_nome, prod.imagem_url
      FROM pedidos p
      LEFT JOIN pedido_itens pi ON p.id = pi.pedido_id
      LEFT JOIN produtos prod ON pi.produto_id = prod.id
      WHERE p.id = ?
    `;

    const params = [orderId];

    if (userId) {
      query += ' AND p.usuario_id = ?';
      params.push(userId);
    }

    const rows = await db.allAsync(query, params);

    if (rows.length === 0) return null;

    const order = {
      id: rows[0].id,
      usuario_id: rows[0].usuario_id,
      total: rows[0].total,
      status: rows[0].status,
      created_at: rows[0].created_at,
      itens: rows.filter(row => row.item_id).map(row => ({
        id: row.item_id,
        produto_id: row.produto_id,
        produto_nome: row.produto_nome,
        imagem_url: row.imagem_url,
        quantidade: row.quantidade,
        preco_unitario: row.preco_unitario
      }))
    };

    return order;
  }
}

module.exports = Order;