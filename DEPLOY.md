# Cloudflare Pages — configuração inicial
Conecte o repositório CONVITE-ANIVERSARIO ao Pages. Branch main, comando npm run build, saída public.
Crie um banco D1 exclusivo e execute schema.sql. Vincule-o ao projeto Pages com nome DB.
Crie um segredo ADMIN_TOKEN aleatório e longo nas configurações do Pages. Nunca publique o valor no GitHub.
A API de catálogo está disponível em /api/gifts. A API administrativa exige Bearer ADMIN_TOKEN.
A configuração inicial usa a URL Sandbox do Asaas, mas ainda não cria cobranças. Checkout, webhook autenticado, autenticação administrativa por sessão e interface de cadastro serão etapas posteriores. Não use em produção financeira ainda.
