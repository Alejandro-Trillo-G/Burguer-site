# Burguer-site

Delivery online da **Ao Ponto Hamburgueria Gourmet** (Sete Lagoas/MG): o cliente escolhe no site, monta o carrinho e envia o pedido pronto pelo WhatsApp.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS 4, shadcn/ui (Radix) e Zustand.

## Funcionalidades

- Cardápio por categorias, com navegação fixa
- Ponto da carne escolhido para cada lanche, adicionais, observação e quantidade
- Endereço preenchido pelo CEP (API ViaCEP, sem chave)
- Oferta de bebida e pergunta sobre sachês de molhos e guardanapos
- Carrinho salvo no navegador
- Entrega ou retirada; Pix, cartão ou dinheiro com troco
- Validação do formulário e mensagem formatada para o WhatsApp
- Layout responsivo e navegação por teclado

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
npm install
cp .env.example .env.local   # preencha o número de WhatsApp
npm run dev                  # http://localhost:3000
```

| Comando             | O que faz                  |
| ------------------- | -------------------------- |
| `npm run build`     | Gera a versão de produção  |
| `npm test`          | Testa carrinho e mensagem  |
| `npm run typecheck` | Verifica os tipos          |

## Antes de publicar

- [ ] Definir `NEXT_PUBLIC_WHATSAPP_NUMBER` (país + DDD + número)
- [ ] Trocar o cardápio e os preços de exemplo em `src/data/menu.ts`
- [ ] Definir `menuIsSample: false` e a taxa de entrega em `src/config/store.ts`
- [ ] Confirmar endereço e prazos
- [ ] Adicionar as fotos reais em `public/fotos/` (ver `LEIA-ME.md`)
- [ ] Substituir `public/logo.png` e `src/app/icon.png` pelo logo original em alta resolução
- [ ] Ter autorização da loja para usar nome e logo

## Estrutura

```
src/
├── app/          páginas, layout e estilos
├── components/
│   ├── cart/     carrinho e finalização
│   ├── home/     destaque e passo a passo
│   ├── layout/   cabeçalho e rodapé
│   ├── menu/     cardápio e personalização
│   └── ui/       componentes shadcn/ui
├── config/       dados da loja
├── data/         cardápio
├── hooks/        hooks React
├── lib/          regras de negócio (testadas)
├── store/        estado com Zustand
└── types/        tipos compartilhados
tests/            testes automatizados
```

## Deploy

Na [Vercel](https://vercel.com/new), importe o repositório e cadastre a variável `NEXT_PUBLIC_WHATSAPP_NUMBER`. Como ela é incorporada na compilação, faça um novo deploy sempre que mudar.
