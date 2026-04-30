import {
  renderContatos,
  salvarContato,
  excluirContato,
} from './controller/AgendaController.mjs';

// expoe as funcoes no escopo global para o onclick do HTML conseguir chamar
Object.assign(window, {
  salvarContato,
  excluirContato,
});

// so roda quando o HTML terminar de carregar
document.addEventListener('DOMContentLoaded', renderContatos);
