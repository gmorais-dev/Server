const userService = require('../services/userService');
const { readJsonBody, sendJson } = require('../utils/http');

async function list(req, res) {
  const users = userService.list();
  sendJson(res, 200, users);
}

async function findById(req, res, id) {
  const user = userService.findById(id);
  sendJson(res, 200, user);
}

async function create(req, res) {
  const body = await readJsonBody(req);
  const user = userService.create(body);
  sendJson(res, 201, user);
}

async function update(req, res, id) {
  const body = await readJsonBody(req);
  const user = userService.update(id, body);
  sendJson(res, 200, user);
}

async function remove(req, res, id) {
  userService.remove(id);
  sendJson(res, 204, null);
}

module.exports = {
  list,
  findById,
  create,
  update,
  remove
};
