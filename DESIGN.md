# Design — Ao Ponto

Direção: **hamburgueria gourmet, quente e elegante**. Parte das cores do logo (vinho e branco).
Não foi comparada com sites reais (UXKIN não conectado).

Os valores vivem em `src/app/globals.css`; nas páginas, use os nomes, nunca o valor.
Somente tema claro. Itens marcados com ainda não estão no código.

## Cores

| Token | Valor | Função | Contraste |
| --- | --- | --- | --- |
| `primary` | `#711c31` | Vinho da marca: hero, botões e títulos de categoria | branco 10,98 |
| `wine-deep` | `#3b0c19` | Cabeçalho, rodapé e fundo de diálogos | branco 16,77 |
| `accent` | `#f2a922` | Dourado: ação principal sobre vinho | texto `#2c0a13` 9,03 |
| `background` | `#fdfbfb` | Fundo da página | |
| `card` | `#ffffff` | Cartões, diálogo e carrinho | |
| `foreground` | `#25131a` | Texto principal | 17,16 |
| `muted` | `#f5eef0` | Faixas e áreas secundárias | |
| `muted-foreground` | `#6e575e` | Texto secundário | 6,39 |
| `border` | `#e8dcdf` | Divisórias | |
| `input` | `#9c7f88` | Borda de campos (mínimo 3:1) | 3,60 |
| `ring` | `#c4536f` | Foco em fundo claro | 4,36 |
| foco em fundo vinho | `accent` | O `ring` sobre `primary` fica em 2,52 | |
| `destructive` | `#b42318` | Erros | 6,57 |
| `whatsapp` | `#176f3d` | Somente o envio pelo WhatsApp | branco 6,22 |

## Tipografia

- **Oswald**: títulos em caixa alta. **Manrope**: texto e interface.
- Escala (tamanho/altura de linha, px): 12/16, 14/20, 16/24, 20/28, 24/32, 30/36, 48/52, 72/74.
- Corpo em 16px; 14px em descrições e interface. Linhas de até 70 caracteres.

## Espaçamento

- Base 4px. Largura do conteúdo: 72rem, margem lateral de 20px.
- Seções: 64px no celular, 96px no desktop.

## Forma e profundidade

- Raios: 6px (controles), 12px (diálogo), 16px (destaques), círculo (logo e categorias).
- Sombra apenas em diálogo, carrinho e destaque do hero.

## Componentes

- **Botões:** primário (vinho), destaque (dourado), contorno, discreto e WhatsApp.
  Todos com estados de hover, foco e desativado. Altura mínima de 44px.
- **Links:** sublinhados no rodapé; hover dourado sobre vinho.
- **Campos:** 44px, rótulo sempre visível, erro abaixo do campo.
- **Cardápio:** cartões com foto, nome, descrição, preço e botão.
- **Navegação:** cabeçalho fixo; categorias fixas; barra do carrinho no celular.

## Imagens e ícones

- Ícones: Lucide. Sem emojis como ícones.
- Fotos: apenas reais, da própria loja, com texto alternativo. Sem foto, mostrar o espaço marcado de `public/fotos/`.
- Logo: usar o arquivo original da loja quando disponível.

## Evitar

Degradês por hábito, efeito de vidro, tudo centralizado, três cartões iguais,
depoimentos, números ou preços inventados.
