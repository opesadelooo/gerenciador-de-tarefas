# Gerenciador de Tarefas

Aplicação web para organizar tarefas do dia a dia, feita com **HTML, CSS e JavaScript puro**, sem frameworks. As tarefas ficam salvas no navegador com `localStorage`, então continuam lá ao recarregar a página.

## Funcionalidades

- Adicionar tarefas pelo formulário (com Enter ou botão)
- Marcar tarefas como concluídas e desfazer a conclusão
- Excluir tarefas individualmente
- Filtrar por **todas**, **ativas** ou **concluídas**
- Contador de tarefas ativas e concluídas
- Botão para limpar todas as tarefas concluídas
- Estado vazio amigável quando não há tarefas
- Persistência automática no `localStorage`
- Acessibilidade: rótulos nos controles, foco visível e contador anunciado para leitores de tela

## Tecnologias

- HTML5 semântico
- CSS3 responsivo
- JavaScript (DOM, eventos e `localStorage`)

## Como executar localmente

Não precisa instalar nada. Clone o repositório e abra o arquivo `index.html` no navegador:

```bash
git clone https://github.com/opesadelooo/gerenciador-de-tarefas.git
cd gerenciador-de-tarefas
```

Se preferir, sirva a pasta com um servidor local simples:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Estrutura de pastas

```text
gerenciador-de-tarefas/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── LICENSE
└── README.md
```

## Próximos passos

- Editar o texto de uma tarefa já criada
- Adicionar prazos e prioridades
- Arrastar para reordenar as tarefas

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
