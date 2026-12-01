# Nascimento Advocacia — Landing Page de Divórcio

Landing Page de Direito de Família (divórcio) da Nascimento Advocacia e Consultoria Jurídica, criada a partir do **Template 1** (React + Vite + Tailwind), com pré-renderização para SEO.

## Fonte de dados

Todo o conteúdo fica em `landing.data.json`: textos das seções, FAQ, advogados, OAB, WhatsApp, SEO e pendências. Os componentes, o JSON-LD e os metadados leem esse arquivo, então não repita esses dados no código.

## Fotos de apoio

1. Salve as fotos em `fotos-recebidas/` com os nomes `1` a `5` (jpg, png ou webp). A ordem está descrita em `scripts/preparar-fotos.py`.
2. Rode `npm run fotos` (requer Python com Pillow). Os arquivos WebP otimizados são gerados em `src/assets/fotos/`.
3. Rode `npm run build`. Cada foto entra automaticamente na seção correspondente; sem a foto, a seção usa o brasão da marca.

Os arquivos originais da marca estão em `brand/`.

## Executar

```bash
npm install
npm run dev
```

## Publicar

```bash
# defina VITE_SITE_URL no .env (veja .env.example)
npm run lint
npm run build      # gera dist/ com HTML pré-renderizado, robots.txt e sitemap.xml
npm run preview    # confere a versão final em http://localhost:4173
```

Publique a pasta `dist/`. Detalhes de SEO, domínio e pendências estão em `SEO.md`.
# nascimento-advocacia
