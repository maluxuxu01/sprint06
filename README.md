Refatoração MVC — 26/11/2026

- Model: o arquivo store.js foi movido para a pasta models e os caminhos de leitura/gravação foram ajustados para ../data/.
- View: a pasta public foi renomeada para views, mantendo os arquivos de tela intactos.
- Controllers: as funções de envio, listagem e sistema foram separadas nos arquivos mensagemController.js e sistemaController.js.
- Routes: as rotas foram organizadas usando Router() nos arquivos mensagemRoutes.js e sistemaRoutes.js.
- Server: o arquivo server.js foi atualizado para conectar as rotas e pastas na mesma ordem do projeto original.