# 📒 Agenda de Contatos - MVC

Este projeto implementa uma **Agenda Telefônica** completa no frontend, com foco em **organização de contatos pessoais**, utilizando uma interface premium em **Dark Mode** e arquitetura **MVC**.

## 🎯 Objetivo
Desenvolver uma aplicação de agenda telefônica utilizando **JavaScript moderno (ES6+)**, aplicando o padrão de responsabilidade única através de uma estrutura de pastas organizada (MVC) e persistência de dados local com `localStorage`.

---

## 📂 Estrutura do Projeto

```text
📁 agenda-contatos/
├── controller/             ← Orquestração entre a View (DOM) e o Service
│   └── AgendaController.mjs
├── model/                  ← Definição da entidade Contato
│   └── Contato.mjs
├── service/                ← Lógica de manipulação de dados e LocalStorage
│   └── AgendaService.mjs
├── index.html              ← Interface principal da aplicação
├── main.mjs                ← Entry point da aplicação
├── package.json            ← Configuração do projeto (type: module)
├── style.css               ← Estilização Dark Mode personalizada
└── README.md               ← Este arquivo
```

---

## ⚙️ Tecnologias Utilizadas

- HTML5
- CSS3 (Custom Dark Theme)
- JavaScript ES6+ (Módulos nativos)
- `Bootstrap 5.3` para layout responsivo
- `LocalStorage API` para persistência de dados no navegador

---

## 🧪 Funcionalidades

- **Adicionar Contato:** Captura de dados via formulário (nome, telefone e e-mail).
- **Listar Contatos:** Renderização automática em tabela ao carregar a página.
- **Remover Contato:** Exclusão de registro específico via ID único.
- **Persistência Automática:** Dados mantidos no `localStorage` mesmo após fechar o navegador.
- **Validação de Campos:** Verificação de campos obrigatórios antes de salvar.
- **Bloqueio de Letras:** Campo telefone não aceita caracteres não numéricos.
- **E-mail Único:** Bloqueio de cadastro de e-mail já existente na agenda.

---

## 🧬 Armazenamento de Dados

- **Client-Side Storage:**
  - Todos os dados são salvos localmente no navegador utilizando o `localStorage`.
  - A lógica de leitura, escrita e exclusão fica centralizada exclusivamente na camada **Service**, garantindo separação clara de responsabilidades.

---

## 📈 Resultados (Resumo)

- Interface 100% responsiva com paleta de cores noturna (*Dark Mode*).
- Fluxo completo de operações (Adicionar, Listar, Remover) operacional.
- Separação estrita de responsabilidades: `localStorage` apenas no Service, manipulação de DOM apenas no Controller.

---

## 📌 Limitações e Próximos Passos

- Dados atrelados à máquina local do usuário (limitação natural do LocalStorage).
- Necessidade futura de implementação de um Backend e Banco de Dados real para ambiente de produção.
- Possibilidade de adicionar funcionalidade de edição de contatos.

---

## 📃 Como Executar

Módulos ES6 exigem um servidor HTTP local — abrir o `index.html` diretamente via `file://` não funciona.

**1. Clone este repositório**
> git clone https://github.com/rodrigontc21/agenda-contatos.git

**2. Acesse a pasta do projeto**
> cd agenda-contatos

**3. Execute com uma das opções abaixo**

| Opção | Ferramenta | Comando |
|-------|-----------|---------|
| 1 (recomendado) | VS Code + Live Server | Botão direito → Open with Live Server |
| 2 | npx serve | `npx serve .` |
| 3 | Python | `python -m http.server 8080` |

Acesse `http://localhost:8080` no navegador.

*(Dica: Para inspecionar os dados salvos, pressione F12 → Application → Local Storage.)*

---

## 👤 Autor

**Rodrigo Vieira** — Estudante

---

## 📝 Licença

Projeto desenvolvido com fins didáticos e acadêmicos.  
Uso livre para estudos e aprimoramento de portfólio.
