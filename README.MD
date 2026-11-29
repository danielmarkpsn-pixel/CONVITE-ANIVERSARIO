# Convite Digital de 15 Anos

Convite digital responsivo com envelope animado e tema verde/dourado. Primeira versão funcional criada como base para personalização, inspirada no vídeo fornecido pelo responsável. Não contém imagens ou músicas extraídas do vídeo original.

## Painel para inserir dados e links

Abra `admin.html` (na hospedagem, `/admin.html`), preencha os dados e links desejados. O painel permite:

- Nome da aniversariante, data, hora e mensagem;
- Local, endereço e Google Maps;
- WhatsApp para confirmação de presença;
- Instagram/filtro, lista e sugestões de presentes;
- Manual dos convidados, link QR/Pix e música.

**Salvar rascunho** mantém os dados apenas no navegador atual, via localStorage. **Baixar configuração para publicar** gera `config.js`. Substitua esse arquivo no GitHub e faça commit para colocar os dados no convite público. A página de administração não tem autenticação nem acesso de escrita ao repositório; não confunda rascunho com publicação.

## Publicação

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save. Ou conectar o repositório a Cloudflare Pages com diretório de saída `/` e sem comando de build.

## Arquivos

- `index.html` + `styles.css` + `script.js`: convite público.
- `config.js`: dados publicados.
- `admin.html` + `admin.css` + `admin.js`: painel de preenchimento.
- `assets/`: opcional para arquivos de mídia autorizados.

Importante: o conteúdo do `config.js` é público. Nunca coloque senhas ou tokens. O horário da contagem regressiva usa o fuso de Manaus (UTC-4); ajuste no script se o evento ocorrer em outro fuso. Música pode depender de permissão de reprodução do navegador.

Esta é uma base funcional, não uma cópia idêntica das animações e dos materiais de terceiros presentes no vídeo de referência.
