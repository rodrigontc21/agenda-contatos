import { AgendaService } from '../service/AgendaService.mjs';
import { Contato } from '../model/Contato.mjs';

const service = new AgendaService();

// monta a tabela com os contatos salvos
export function renderContatos() {
  const tbody = document.getElementById('tbl-contatos');
  const lista = service.getContatos();

  tbody.innerHTML = lista.length === 0
    ? `<tr><td colspan="4" class="text-center text-muted">Nenhum contato cadastrado.</td></tr>`
    : lista.map(c => `
        <tr>
          <td>${c.nome}</td>
          <td>${c.telefone}</td>
          <td>${c.email ?? ''}</td>
          <td>
            <button class="btn btn-sm btn-outline-danger"
              onclick="excluirContato(${c.id})">Excluir</button>
          </td>
        </tr>`
    ).join('');
}

export function salvarContato(form) {
  // FormData pega os dados do formulario, o fromEntries transforma em objeto
  const dados = Object.fromEntries(new FormData(form));

  if (!dados.nome?.trim() || !dados.telefone?.trim()) {
    mostrarAlerta('Nome e telefone são obrigatórios.', 'danger');
    return;
  }

  if (!/^[\d\s()\-+]+$/.test(dados.telefone.trim())) {
    mostrarAlerta('Telefone inválido. Use apenas números.', 'danger');
    return;
  }

  if (dados.email?.trim()) {
    // verifica se o email ja existe antes de salvar
    const emailExiste = service.getContatos().some(c => c.email === dados.email.trim());
    if (emailExiste) {
      mostrarAlerta('Este e-mail já está cadastrado.', 'danger');
      return;
    }
  }

  const contato = new Contato(dados);
  service.saveContato(contato);
  form.reset();
  renderContatos();
  mostrarAlerta('Contato salvo com sucesso!', 'success');
}

export function excluirContato(id) {
  if (!confirm('Confirma a exclusão deste contato?')) return;
  service.deleteContato(id);
  renderContatos();
}

// exibe um alerta na tela e some depois de 3 segundos
function mostrarAlerta(msg, tipo) {
  const div = document.getElementById('alerta');
  div.className = `alert alert-${tipo}`;
  div.textContent = msg;
  div.classList.remove('d-none');
  setTimeout(() => div.classList.add('d-none'), 3000);
}
