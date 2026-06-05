const { createServer } = require('./src/app');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const server = createServer();

server.listen(PORT, HOST, () => {
  console.log(`Servidor rodando em http://${HOST}:${PORT}`);
  console.log('Rotas: GET /health, GET/POST /usuarios, GET/PUT/DELETE /usuarios/:id');
});
