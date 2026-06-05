const tables = {
  usuarios: []
};

const sequences = {
  usuarios: 1
};

function query(sql, params = []) {
  const normalizedSql = sql.trim().replace(/\s+/g, ' ').toUpperCase();

  if (normalizedSql === 'SELECT * FROM USUARIOS') {
    return tables.usuarios.map(clone);
  }

  if (normalizedSql === 'SELECT * FROM USUARIOS WHERE ID = ?') {
    const [id] = params;
    const user = tables.usuarios.find((item) => item.id === Number(id));
    return user ? clone(user) : null;
  }

  if (normalizedSql === 'SELECT * FROM USUARIOS WHERE EMAIL = ?') {
    const [email] = params;
    const user = tables.usuarios.find((item) => item.email === email);
    return user ? clone(user) : null;
  }

 
  if (normalizedSql === 'INSERT INTO USUARIOS (NOME, EMAIL) VALUES (?, ?)') {
    const [nome, email] = params;
    const user = {
      id: sequences.usuarios++,
      nome,
      email
    };

    tables.usuarios.push(user);
    return clone(user);
  }

  if (normalizedSql === 'UPDATE USUARIOS SET NOME = ?, EMAIL = ? WHERE ID = ?') {
    const [nome, email, id] = params;
    const index = tables.usuarios.findIndex((item) => item.id === Number(id));

    if (index === -1) {
      return null;
    }

    tables.usuarios[index] = {
      id: Number(id),
      nome,
      email
    };

    return clone(tables.usuarios[index]);
  }

  if (normalizedSql === 'DELETE FROM USUARIOS WHERE ID = ?') {
    const [id] = params;
    const index = tables.usuarios.findIndex((item) => item.id === Number(id));

    if (index === -1) {
      return 0;
    }

    tables.usuarios.splice(index, 1);
    return 1;
  }

  throw new Error(`SQL nao suportado pelo banco em memoria: ${sql}`);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

module.exports = {
  query
};
