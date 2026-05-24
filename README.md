# Coxinha Express — Site

Site institucional / vitrine da **Coxinha Express** (mini salgados e churros — Belém/PA).
Vitrine pura: não vende pelo site, todos os CTAs apontam pra WhatsApp ou iFood.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4** (paleta vermelho/amarelo da marca)
- **Sem banco de dados** — é só uma landing
- Hospedagem prevista: **Vercel** (gratuito)

## Estrutura

```
app/
  layout.tsx        # Layout raiz + metadata + fontes (Fredoka / Baloo 2)
  page.tsx          # Página única que monta todas as seções
  globals.css       # Tailwind + paleta da marca + animações
components/
  Header.tsx        # Topo com nav sticky e menu mobile
  Hero.tsx          # Hero com CTAs iFood + WhatsApp
  Sobre.tsx         # "Sobre a gente" com destaques (fábrica, nota, etc.)
  Cardapio.tsx      # Catálogo das 4 categorias (com fotos)
  Festa.tsx         # Destaque dos Kits Festa
  Revenda.tsx       # Seção B2B (revenda atacado)
  Onde.tsx          # Endereço + horário + mapa embed
  Contato.tsx       # 3 cards (WhatsApp / iFood / Fixo)
  Footer.tsx        # Rodapé com contato + horário + redes sociais
  WhatsAppFlutuante.tsx  # Botão WhatsApp fixo (canto inferior direito)
lib/
  site.ts           # Dados da loja (endereço, telefones, redes sociais, mapa)
  menu.ts           # Categorias do cardápio (sem preços — preço fica no iFood)
public/
  logo.png          # Logo Coxinha Express
  produtos/         # Fotos dos produtos (cones, kits festa, etc.)
```

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000` (ou 3001 se a porta estiver ocupada).

## Como editar conteúdo

**Quase tudo de texto/contato fica em 2 arquivos:**

- `lib/site.ts` → endereço, telefones, horário, link do iFood, redes sociais
- `lib/menu.ts` → categorias e itens do cardápio (texto, descrições, foto)

**Pra trocar fotos:** substitua os arquivos em `public/produtos/` ou mude o
caminho no `lib/menu.ts` / nos componentes (`Hero.tsx`, `Sobre.tsx`, `Festa.tsx`).

## Pendências antes de publicar

1. **Redes sociais** — colocar os @ reais em `lib/site.ts` (campo `redesSociais`)
2. **Coordenadas do mapa** — o embed usa busca por endereço. Funciona, mas se
   quiser pin exato, gerar embed no Google Maps e atualizar `site.mapa.embedUrl`.
3. **Domínio** — comprar (ex: `coxinhaexpress.com.br`) e apontar pra Vercel.
4. **OG image** — gerar imagem `og.jpg` (1200×630) pra preview no WhatsApp/redes
   e adicionar em `app/layout.tsx`.

## Como publicar (deploy)

1. Subir o repositório no GitHub
2. Conectar na Vercel (gratuito) → deploy automático a cada push
3. Apontar o domínio pro Vercel
