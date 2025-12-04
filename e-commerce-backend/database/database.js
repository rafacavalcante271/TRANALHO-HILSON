const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho para o arquivo do banco de dados
const dbPath = path.join(__dirname, 'ecommerce.db');

// Criar conexão com o banco
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Erro ao conectar com SQLite:', err.message);
  } else {
    console.log('✅ Conectado ao SQLite com sucesso!');
    initDatabase();
  }
});

// Inicializar o banco com tabelas
const initDatabase = () => {
  db.serialize(() => {
    // Tabela de categorias
    db.run(`CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE,
      descricao TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabela de usuários
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabela de produtos
    db.run(`CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      descricao TEXT,
      preco REAL NOT NULL,
      estoque INTEGER NOT NULL DEFAULT 0,
      imagem_url TEXT,
      categoria_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (categoria_id) REFERENCES categorias(id)
    )`);

    // Tabela de carrinho
    db.run(`CREATE TABLE IF NOT EXISTS carrinho (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      produto_id INTEGER NOT NULL,
      quantidade INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id),
      UNIQUE(usuario_id, produto_id)
    )`);

    // Tabela de pedidos
    db.run(`CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      total REAL NOT NULL,
      status TEXT DEFAULT 'pendente',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    )`);

    // Tabela de itens do pedido
    db.run(`CREATE TABLE IF NOT EXISTS pedido_itens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pedido_id INTEGER NOT NULL,
      produto_id INTEGER NOT NULL,
      quantidade INTEGER NOT NULL,
      preco_unitario REAL NOT NULL,
      FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id)
    )`);

    // Inserir dados iniciais
    insertInitialData();
  });
};

// Inserir dados iniciais
const insertInitialData = () => {
  // Categorias
  const categories = [
    ['Eletrônicos', 'Dispositivos eletrônicos e gadgets'],
    ['Roupas', 'Vestuário em geral'],
    ['Livros', 'Livros de diversos gêneros'],
    ['Casa', 'Produtos para casa e decoração']
  ];

  categories.forEach(([nome, descricao]) => {
    db.run(
      'INSERT OR IGNORE INTO categorias (nome, descricao) VALUES (?, ?)',
      [nome, descricao]
    );
  });

  // Produtos
  const products = [
    ['Camiseta Anime Naruto Shippuden Verdão', '100% algodão para um toque macio e confortável contra a pele.', 999.99, 50, 1, 'https://http2.mlstatic.com/D_NQ_NP_862101-MLB84692058191_052025-O-camiseta-camisa-naruto-uzumaki-anime-manga-classico-moda-1.webp'],
    ['One Piece Anime Figure Sun God Nika Luffy', 'A figura captura fielmente o visual único do Gear 5, que inclui cabelo e roupas predominantemente brancos (exceto pelos shorts, que permanecem azuis), uma expressão facial divertida, olhos em espiral e uma auréola de fumaça distinta ao redor do pescoço, que simula nuvens.', 1999.99, 25, 1, 'https://ae-pic-a1.aliexpress-media.com/kf/S46e2756641994a78ab26ea2376b664c4z.jpg_720x720q75.jpg_.avif'],
    ['Jujutsu Kaisen Anime POSTER', 'Os pôsteres do anime Jujutsu Kaisen capturam a atmosfera sombria e a ação intensa da série, apresentando uma variedade de designs que vão desde artes promocionais icônicas até retratos dos personagens principais.', 29.99, 100, 2, 'https://ae-pic-a1.aliexpress-media.com/kf/Sd853a6b4483b4409ae0708c6db798c75U.jpg_960x960q75.jpg_.avif'],
    ['Caneca Jujutsu Kaisen com Satoru Gojo', 'Caneca do Jujutsu Kaisen com Satoru Gojo é geralmente feita de porcelana ou cerâmica de alta qualidade, com capacidade média de 325 ml, e possui estampas em alta definição que retratam o personagem em diferentes poses ou utilizando suas técnicas.', 49.99, 30, 3, 'https://m.media-amazon.com/images/I/71HhwItONHL._AC_SX679_.jpg']
  ];

  products.forEach(([nome, descricao, preco, estoque, categoria_id, imagem_url]) => {
    db.run(
      `INSERT OR IGNORE INTO produtos 
       (nome, descricao, preco, estoque, categoria_id, imagem_url) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nome, descricao, preco, estoque, categoria_id, imagem_url]
    );
  });

  console.log('📊 Dados iniciais inseridos');
};

// Promisify para usar async/await
db.runAsync = function (sql, params = []) {
  return new Promise((resolve, reject) => {
    this.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

db.getAsync = function (sql, params = []) {
  return new Promise((resolve, reject) => {
    this.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

db.allAsync = function (sql, params = []) {
  return new Promise((resolve, reject) => {
    this.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

module.exports = db;