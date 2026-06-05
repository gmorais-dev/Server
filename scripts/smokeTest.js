const userService = require('../src/services/userService');

const createdUser = userService.create({
  nome: 'Joao',
  email: 'joao@email.com'
});

const foundUser = userService.findById(createdUser.id);
assert(foundUser.email === 'joao@email.com', 'Usuario criado deve ser encontrado');

const updatedUser = userService.update(createdUser.id, {
  nome: 'Joao Silva',
  email: 'joao.silva@email.com'
});
assert(updatedUser.nome === 'Joao Silva', 'Usuario deve ser atualizado');

const users = userService.list();
assert(users.length === 1, 'Lista deve ter um usuario');

userService.remove(createdUser.id);
assert(userService.list().length === 0, 'Lista deve ficar vazia apos delete');

console.log('Smoke test CRUD OK');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
