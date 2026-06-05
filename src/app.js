const http = require('http');
const { sendJson } = require('./utils/http');
const { handleUserRoutes } = require('./routes/userRoutes');

function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://${req.headers.host}`);

      if (req.method === 'GET' && url.pathname === '/health') {
        sendJson(res, 200, {
          status: 'ok',
          message: 'API rodando'
        });
        return;
      }

      const handled = await handleUserRoutes(req, res, url);
      if (handled) {
        return;
      }

      sendJson(res, 404, {
        error: 'Rota nao encontrada'
      });
    } catch (error) {
      sendJson(res, error.statusCode || 500, {
        error: error.message || 'Erro interno'
      });
    }
  });
}

module.exports = {
  createServer
};
