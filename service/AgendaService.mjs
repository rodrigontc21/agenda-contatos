const KEY = 'agenda_contatos'; // chave usada para salvar no localStorage

// service responsavel por toda a logica com o localStorage
export class AgendaService {
  getContatos() {
    const dados = localStorage.getItem(KEY);
    return dados ? JSON.parse(dados) : []; // JSON.parse converte o texto salvo em array
  }

  saveContato(contato) {
    const lista = this.getContatos();
    lista.push(contato);
    localStorage.setItem(KEY, JSON.stringify(lista)); // JSON.stringify converte o array em texto para salvar
  }

  deleteContato(id) {
    // filter mantem so os contatos com id diferente do que foi passado
    const lista = this.getContatos().filter(c => c.id !== id);
    localStorage.setItem(KEY, JSON.stringify(lista));
  }
}
