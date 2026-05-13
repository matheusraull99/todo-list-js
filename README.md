# To-Do List

> 🟢 Júnior — Lista de tarefas com filtros e persistência no localStorage

## Diagrama

```mermaid
flowchart TD
    A([Usuário]) --> B{Ação}
    B -->|Adicionar| C[Criar tarefa] --> D[localStorage]
    B -->|Marcar| E[Toggle done] --> D
    B -->|Filtrar| F[Exibir filtrado]
    B -->|Remover| G[Deletar] --> D
    D --> H[Renderizar lista]
```

## Tecnologias

- HTML5
- CSS3
- JavaScript ES2022
- localStorage

## Como usar

Abra `index.html` no browser.

## Estrutura

```
todo-list-js/
├── index.html
├── style.css
└── app.js
```
