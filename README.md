# 📒 Agenda de Contatos — MVC Simples

Este projeto é uma aplicação de **Agenda Telefônica** desenvolvida com JavaScript moderno (ES6+),
aplicando o padrão **MVC** com separação clara de responsabilidades e persistência de dados via `localStorage`.

---

## 🛠️ Tecnologias Utilizadas

* **Linguagem:** JavaScript ES6+ (Módulos nativos)
* **Interface:** HTML5 + CSS3
* **Persistência:** localStorage (sem backend)
* **Padrão Arquitetural:** MVC (Model • View • Controller)
* **Entry Point:** `main.mjs`

---

## 🗂️ Estrutura do Projeto

```plaintext
/project-root
│   index.html
│   main.mjs
│   package.json
│
├── /model
│       Contato.mjs          # Definição da entidade (nome, telefone, email, id)
│
├── /controller
│       AgendaController.mjs # Orquestra eventos DOM ↔ Service
│
└── /service
        AgendaService.mjs    # Lógica de dados e manipulação do localStorage
```

---

## ✅ Funcionalidades

* ➕ **Adicionar Contato** — Captura os dados do formulário e persiste via service
* 📋 **Listar Contatos** — Renderiza todos os contatos salvos ao carregar a página
* 🗑️ **Remover Contato** — Exclui um registro pelo seu ID único
* 💾 **Persistência Automática** — Os dados sobrevivem ao reload da página

---

## 🚀 Como executar o projeto

1. Clone este repositório:
```bash
   git clone https://github.com/rodrigontc21/agenda-contatos.git
```

2. Acesse a pasta do projeto:
```bash
   cd agenda-contatos
```

3. Abra o `index.html` diretamente no navegador **ou** sirva com um servidor local:
```bash
   npx serve .
   # ou
   npx http-server .
```

> ⚠️ Por usar `type="module"`, o projeto **não funciona** ao abrir o HTML direto via `file://`. Use um servidor local.

---

## 📚 Sobre o Projeto (Fins Educacionais)

Este repositório foi desenvolvido como **atividade laboratorial** para a disciplina de desenvolvimento web.
O objetivo central é praticar a organização de código com o padrão **MVC**, o uso de **módulos ES6** nativos
e a persistência de estado no cliente com `localStorage`, sem dependência de frameworks ou bibliotecas externas.
