# Agenda de Contatos

Aplicação web de agenda telefônica desenvolvida com JavaScript ES6+ seguindo a arquitetura MVC, com persistência de dados via localStorage.

## Tecnologias

- HTML5
- CSS3
- Bootstrap 5.3
- JavaScript ES6+ (Módulos)
- localStorage

## Estrutura do Projeto

```
agenda-contatos/
├── index.html
├── main.mjs
├── package.json
├── style.css
├── model/
│   └── Contato.mjs
├── service/
│   └── AgendaService.mjs
└── controller/
    └── AgendaController.mjs
```

## Funcionalidades

- Adicionar contato (nome, telefone, e-mail)
- Listar contatos em tabela
- Remover contato
- Persistência automática via localStorage
- Validação de campos obrigatórios
- Bloqueio de letras no campo telefone
- Bloqueio de e-mail duplicado

## Como Executar

Módulos ES6 exigem um servidor HTTP local. Escolha uma das opções:

**VS Code — Live Server**
```
Botão direito no index.html → Open with Live Server
```

**npx serve**
```bash
npx serve .
```

**Python**
```bash
python -m http.server 8080
```

Acesse `http://localhost:8080` no navegador.

## Autor

Rodrigo Vieira
