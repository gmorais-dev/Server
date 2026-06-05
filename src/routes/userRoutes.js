const userController = require('../controllers/userController');
const { sendJson } = require('../utils/http');

async function handleUserRoutes(req, res, url) {
  const userIdMatch = url.pathname.match(/^\/usuarios\/(\d+)$/);

  if (req.method === 'GET' && url.pathname === '/usuarios') {
    await userController.list(req, res);
    return true;
  }

  if (req.method === 'POST' && url.pathname === '/usuarios') {
    await userController.create(req, res);
    return true;
  }

  if (userIdMatch) {
    const id = Number(userIdMatch[1]);

    if (req.method === 'GET') {
      await userController.findById(req, res, id);
      return true;
    }

    if (req.method === 'PUT') {
      await userController.update(req, res, id);
      return true;
    }

    if (req.method === 'DELETE') {
      await userController.remove(req, res, id);
      return true;
    }

    sendJson(res, 405, {
      error: 'Metodo nao permitido para esta rota'
    });
    return true;
  }

  return false;
}

module.exports = {
  handleUserRoutes
};
