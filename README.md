# Quiz Quadro Pro do Eletricista

Quiz de vendas do app Quadro Pro. Página única (`index.html`), sem build. As funções em `api/` gravam visitas e respostas no Supabase (projeto "Projects All", schema `qq`).

- Configuração rápida: bloco `QUIZ_CONFIG` no topo do `index.html` (preço, cronômetro, link do checkout).
- Textos, imagens, vídeo e link do checkout também são editáveis pelo painel `/adm` do QuizTDG (funil "Quadro Pro" → Editar textos do quiz).
- Teste: `?debug=1` mostra os eventos; `?debug=1&step=10` abre direto a oferta.

Variáveis na Vercel: `SUPABASE_URL`, `SUPABASE_KEY` (anon), `QQ_DB_SECRET`, `PAINEL_API_SECRET` (mesma do `QUADRO_API_SECRET` no QuizTDG), `EDIT_SECRET`.
