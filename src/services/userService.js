const userRepository = require('../repositories/userRepository');
const { User } = require('../models/userModel');

function list() {
  return userRepository.list();
}
function listForName(name) {
  return userRepository.listForName(name);
}

function findById(id) {
  const user = userRepository.findById(id);

  if (!user) {
    throwNotFound('Usuario nao encontrado');
  }

  return user;
}

function create(data) {
  const user = new User(data);
  user.validate();

  const existingUser = userRepository.findByEmail(user.email);
  if (existingUser) {
    throwBusinessError('Ja existe usuario com este email');
  }

  return userRepository.create(user);
}

function update(id, data) {
  findById(id);

  const user = new User({
    id,
    nome: data.nome,
    email: data.email
  });
  user.validate();

  const existingUser = userRepository.findByEmail(user.email);
  if (existingUser && existingUser.id !== Number(id)) {
    throwBusinessError('Ja existe usuario com este email');
  }

  return userRepository.update(id, user);
}

function remove(id) {
  const affectedRows = userRepository.remove(id);

  if (affectedRows === 0) {
    throwNotFound('Usuario nao encontrado');
  }
}

function throwNotFound(message) {
  const error = new Error(message);
  error.statusCode = 404;
  throw error;
}

function throwBusinessError(message) {
  const error = new Error(message);
  error.statusCode = 409;
  throw error;
}

module.exports = {
  list,
  findById,
  create,
  update,
  remove,
  listForName
};
