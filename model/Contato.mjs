// classe que representa um contato da agenda
export class Contato {
  constructor({ id = null, nome, telefone, email }) {
    this.id       = id ?? Date.now(); // Date.now() gera um numero unico baseado no tempo
    this.nome     = nome;
    this.telefone = telefone;
    this.email    = email;
  }
}
