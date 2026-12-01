# SEO — Nascimento Advocacia (Divórcio)

## Posicionamento trabalhado

- **Intenção principal:** advogado para divórcio com atendimento online.
- **Termos secundários:** divórcio consensual, divórcio litigioso, divórcio em cartório (extrajudicial), partilha de bens, guarda e pensão alimentícia, divórcio sem consentimento do cônjuge, divórcio pela internet, Direito de Família.
- **Localização:** o briefing informa apenas atendimento 100% online, sem cidade ou endereço. Nenhuma localidade foi declarada. Se o escritório quiser atuação local, informe a cidade para incluí-la no título, no conteúdo e no JSON-LD.
- Termos distribuídos no title, H1, H2/H3 das seções, cards de serviços e FAQ, sem `meta keywords`.

## Configuração de domínio

O domínio público é definido em **um único lugar**: a variável `VITE_SITE_URL` (arquivo `.env` ou variável do ambiente de build; veja `.env.example`). Também é aceita a variável `SITE_URL`.

Durante `npm run build`, o script `scripts/prerender.mjs` usa esse valor para gerar:

- `<link rel="canonical">`, `og:url`, `og:image` e `twitter:image` absolutos;
- URLs e `@id` do JSON-LD;
- `dist/robots.txt` com a linha `Sitemap:`;
- `dist/sitemap.xml` apenas com a URL canônica.

**Sem domínio configurado (situação atual):** o build aplica `noindex, nofollow`, não gera canonical nem sitemap, e o `robots.txt` bloqueia o rastreamento. Isso evita indexar uma publicação provisória. URLs com `localhost` ou sem `https://` interrompem o build.

## O que foi implementado

- **Pré-renderização:** o template é uma aplicação React + Vite. O build gera a versão de servidor (`vite build --ssr`) e grava o HTML completo em `dist/index.html`, que depois é hidratado no navegador (`hydrateRoot`). O conteúdo principal, com 1 H1, 5 H2 e 20 H3, existe no HTML inicial.
- **Metadados:** title (52 caracteres), meta description (145 caracteres), `lang="pt-BR"`, viewport, theme-color, author, favicon (32/48 px), apple-touch-icon, manifesto, `robots` e `googlebot` com `max-image-preview:large`.
- **Compartilhamento:** Open Graph e Twitter Card com a imagem `public/og-nascimento-advocacia.jpg` (1200 × 630, logotipo oficial em fundo grafite), tipo, dimensões e texto alternativo.
- **JSON-LD (`@graph`):** `WebSite`, `WebPage`, `LegalService` (nome, descrição, logo, `foundingDate` 2014, áreas de conhecimento, advogados), dois `Person` (Washington e Pablo Nascimento; a OAB entra como `identifier` quando for preenchida) e `FAQPage` com as 6 perguntas visíveis na página. Telefone e e-mail entram automaticamente quando forem preenchidos em `landing.data.json`.
- **Semântica:** `header`, `nav`, `main`, `section` com `aria-labelledby`, `article`, `address`, `footer`, link para pular ao conteúdo, menu acessível (`aria-expanded`/`aria-controls`) e foco visível.
- **Imagens:** foto de abertura no HTML inicial como `<img>` com `fetchpriority="high"` (maior elemento visível); fotos de apoio recortadas no tamanho de exibição e convertidas para WebP (15 a 145 KB), com texto alternativo descritivo.
- **Performance:** imagens da marca em WebP com largura/altura declaradas; imagem principal com `fetchpriority="high"`, demais com `loading="lazy"`; fontes com `preconnect` e uma única requisição ao Google Fonts; as dependências não usadas do template (`axios`, catálogo e cliente HTTP) foram removidas.
- **Rotas:** página única. `public/404.html` com `noindex` para hospedagens que suportam página 404 própria. `politica-de-privacidade.html` com `noindex, follow` e fora do sitemap.

## Pendências (bloqueiam a publicação)

1. **WhatsApp do escritório.** Enquanto `contact.whatsapp` estiver vazio, todos os botões apontam para `#contato` e nenhum link `wa.me`/`tel:` é gerado.
2. **OAB de Washington Nascimento e de Pablo Nascimento** (UF e número): preencher em `professional.lawyers[].oab`; o número aparece no rodapé e no JSON-LD.
3. **Domínio oficial** em `VITE_SITE_URL`.
4. **Foto profissional de Washington e Pablo Nascimento**, com autorização. Até lá, a seção “O escritório” usa a foto de apoio nº 5 ou o brasão.
5. **Licença das fotos de apoio:** as 5 fotos já estão aplicadas (`fotos-recebidas/` → `src/assets/fotos/`), mas é preciso confirmar a licença de uso dessas imagens de banco.
6. **Política de Privacidade:** texto-base gerado, que precisa de revisão e aprovação pelos advogados.
7. **Aprovação final do conteúdo** pelo cliente.

## Checklist após a publicação

- [ ] Rodar `npm run build` com `VITE_SITE_URL` definido e publicar a pasta `dist/`.
- [ ] Abrir `https://dominio/robots.txt` e `https://dominio/sitemap.xml`.
- [ ] Verificar o domínio no Google Search Console e enviar o sitemap.
- [ ] Testar a página no Teste de Pesquisa Aprimorada (dados estruturados) e no Schema Markup Validator.
- [ ] Testar a prévia de compartilhamento (WhatsApp, Facebook Sharing Debugger, LinkedIn Post Inspector).
- [ ] Rodar o PageSpeed Insights em celular e desktop.
- [ ] Configurar a hospedagem para devolver 404 real com `404.html` em URLs inexistentes, sem redirecionar tudo para a página inicial.
- [ ] Manter o Perfil da Empresa no Google (se houver) consistente com nome, telefone, horário e domínio.
