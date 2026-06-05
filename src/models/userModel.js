class User {
  constructor({ id = null, nome, email }) {
    this.id = id;
    this.nome = nome;
    this.email = email;
  }

  validate() {
    if (!this.nome || typeof this.nome !== 'string') {
      throwValidationError('Nome e obrigatorio');
    }

    if (!this.email || typeof this.email !== 'string') {
      throwValidationError('Email e obrigatorio');
    }

    if (!this.email.includes('@')) {
      throwValidationError('Email invalido');
    }
  }
}

function throwValidationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  throw error;
}

module.exports = {
  User
};
