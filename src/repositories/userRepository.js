const database = require('../database/memoryDatabase');

const SQL = {
  SELECT_ALL: 'SELECT * FROM usuarios',
  SELECT_BY_ID: 'SELECT * FROM usuarios WHERE id = ?',
  SELECT_BY_EMAIL: 'SELECT * FROM usuarios WHERE email = ?',
  INSERT: 'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
  UPDATE: 'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
  DELETE: 'DELETE FROM usuarios WHERE id = ?'
};

function list() {
  return database.query(SQL.SELECT_ALL);
}

function findById(id) {
  return database.query(SQL.SELECT_BY_ID, [id]);
}

function listForName(name) { 
   return database.query(SQL.SELECT_ALL).filter(user => user.nome.toLowerCase().includes(name.toLowerCase()));
}

function findByEmail(email) {
  return database.query(SQL.SELECT_BY_EMAIL, [email]);
}

function create(user) {
  return database.query(SQL.INSERT, [user.nome, user.email]);
}

function update(id, user) {
  return database.query(SQL.UPDATE, [user.nome, user.email, id]);
}

function remove(id) {
  return database.query(SQL.DELETE, [id]);
}

module.exports = {
  list,
  findById,
  findByEmail,
  create,
  update,
  remove,
  listForName
};
