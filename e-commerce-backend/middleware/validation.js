const validateProduct = (req, res, next) => {
  const { nome, preco, estoque, categoria_id } = req.body;

  if (!nome || !preco || !estoque || !categoria_id) {
    return res.status(400).json({ 
      error: 'Campos obrigatórios: nome, preco, estoque, categoria_id' 
    });
  }

  if (typeof preco !== 'number' || preco <= 0) {
    return res.status(400).json({ error: 'Preço deve ser um número positivo' });
  }

  if (typeof estoque !== 'number' || estoque < 0) {
    return res.status(400).json({ error: 'Estoque deve ser um número não negativo' });
  }

  next();
};

const validateUser = (req, res, next) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ error: 'Campos obrigatórios: nome, email, senha' });
  }

  if (senha.length < 6) {
    return res.status(400).json({ error: 'Senha deve ter pelo menos 6 caracteres' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ error: 'Email inválido' });
  }

  next();
};

module.exports = {
  validateProduct,
  validateUser
};