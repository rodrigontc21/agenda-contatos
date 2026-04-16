import {
  renderContatos,
  salvarContato,
  excluirContato,
} from './controller/AgendaController.mjs';

Object.assign(window, {
  salvarContato,
  excluirContato,
});

document.addEventListener('DOMContentLoaded', renderContatos);
