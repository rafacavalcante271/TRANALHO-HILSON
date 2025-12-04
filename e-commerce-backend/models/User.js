const db = require('../database/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { nome, email, senha } = userData;
    const hashedPassword = await bcrypt.hash(senha, 10);

    const result = await db.runAsync(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, hashedPassword]
    );

    return result.id;
  }

  static async findByEmail(email) {
    return await db.getAsync('SELECT * FROM usuarios WHERE email = ?', [email]);
  }

  static async findById(id) {
    return await db.getAsync(
      'SELECT id, nome, email, created_at FROM usuarios WHERE id = ?',
      [id]
    );
  }

  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;