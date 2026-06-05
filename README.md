# CRUD Node.js Nativo

Base para estudar backend JavaScript sem Express, usando camadas parecidas com Java:

- `server.js`: inicializa o servidor HTTP.
- `src/app.js`: recebe a request e delega para as rotas.
- `src/routes/`: camada de roteamento HTTP.
- `src/controllers/`: traduz HTTP para chamada de service.
- `src/services/`: regras de negocio.
- `src/repositories/`: acesso aos dados.
- `src/database/`: banco em memoria com uma funcao `query(sql, params)`.
- `src/models/`: modelo e validacao da entidade.

## Rodar

```bash
npm start
```

ou:

```bash
node server.js
```

## Endpoints

```text
GET    /health
GET    /usuarios
GET    /usuarios/:id
POST   /usuarios
PUT    /usuarios/:id
DELETE /usuarios/:id
```

## Exemplos

Criar usuario:

```bash
curl -X POST http://127.0.0.1:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Joao","email":"joao@email.com"}'
```

Listar:

```bash
curl http://127.0.0.1:3000/usuarios
```

Atualizar:

```bash
curl -X PUT http://127.0.0.1:3000/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Joao Silva","email":"joao.silva@email.com"}'
```

Deletar:

```bash
curl -X DELETE http://127.0.0.1:3000/usuarios/1
```
