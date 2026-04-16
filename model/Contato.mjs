export class Contato {
  constructor({ id = null, nome, telefone, email }) {
    this.id       = id ?? Date.now();
    this.nome     = nome;
    this.telefone = telefone;
    this.email    = email;
  }
}
