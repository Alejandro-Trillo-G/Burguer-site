/**
 * CARDÁPIO DE DEMONSTRAÇÃO
 * Itens e preços são exemplos (apenas a composição do Smash Triplo veio de uma
 * publicação da loja). Substitua pelos dados reais e depois defina
 * `menuIsSample: false` em `src/config/store.ts`.
 */
import type { Category, Extra, Product } from "../types";

export const CATEGORIES: Category[] = [
  { id: "artesanais", name: "Artesanais", description: "Blend da casa grelhado no ponto que você escolher." },
  { id: "smash", name: "Smash", description: "Carne prensada na chapa, com bordas crocantes." },
  { id: "combos", name: "Combos", description: "Hambúrguer, batata e bebida em um só pedido." },
  { id: "porcoes", name: "Porções", description: "Para dividir, ou não." },
  { id: "bebidas", name: "Bebidas", description: "Bem geladas." },
];

export const EXTRAS: Extra[] = [
  { id: "cheddar", name: "Cheddar extra", priceCents: 400 },
  { id: "bacon", name: "Bacon", priceCents: 600 },
  { id: "ovo", name: "Ovo", priceCents: 300 },
  { id: "cebola", name: "Cebola caramelizada", priceCents: 400 },
  { id: "maionese", name: "Maionese de chimichurri", priceCents: 300 },
];

const BURGER_EXTRAS = EXTRAS.map((extra) => extra.id);

export const PRODUCTS: Product[] = [
  {
    id: "classico",
    categoryId: "artesanais",
    name: "Clássico da Casa",
    description: "Blend de 160 g, queijo prato, alface, tomate, cebola roxa e maionese da casa no brioche.",
    priceCents: 2990,
    hasDoneness: true,
    extraIds: BURGER_EXTRAS,
  },
  {
    id: "cheddar-bacon",
    categoryId: "artesanais",
    name: "Cheddar e Bacon",
    description: "Blend de 160 g, cheddar cremoso, bacon crocante e cebola caramelizada no brioche.",
    priceCents: 3490,
    hasDoneness: true,
    extraIds: BURGER_EXTRAS,
    highlight: true,
  },
  {
    id: "gorgonzola",
    categoryId: "artesanais",
    name: "Gorgonzola e Mel",
    description: "Blend de 160 g, creme de gorgonzola, fio de mel e rúcula no pão australiano.",
    priceCents: 3690,
    hasDoneness: true,
    extraIds: BURGER_EXTRAS,
  },
  {
    id: "smash-simples",
    categoryId: "smash",
    name: "Smash Simples",
    description: "70 g de carne, cheddar, picles e maionese da casa.",
    priceCents: 1990,
    extraIds: BURGER_EXTRAS,
  },
  {
    id: "smash-triplo",
    categoryId: "smash",
    name: "Smash Triplo",
    description: "210 g de carne, 6 fatias de cheddar, cebola caramelizada e maionese de chimichurri.",
    priceCents: 3690,
    extraIds: BURGER_EXTRAS,
    highlight: true,
  },
  {
    id: "combo-classico",
    categoryId: "combos",
    includesDrink: true,
    name: "Combo Clássico",
    description: "Clássico da Casa, batata canoa e refrigerante em lata.",
    priceCents: 4490,
    hasDoneness: true,
    extraIds: BURGER_EXTRAS,
  },
  {
    id: "combo-smash",
    categoryId: "combos",
    includesDrink: true,
    name: "Combo Smash Triplo",
    description: "Smash Triplo, batata canoa e refrigerante em lata.",
    priceCents: 4990,
    extraIds: BURGER_EXTRAS,
  },
  {
    id: "batata-canoa",
    categoryId: "porcoes",
    name: "Batata Canoa",
    description: "Porção individual, sequinha e temperada.",
    priceCents: 1490,
    extraIds: ["maionese"],
  },
  {
    id: "batata-cheddar",
    categoryId: "porcoes",
    name: "Batata com Cheddar e Bacon",
    description: "Porção para dividir, coberta com cheddar cremoso e bacon.",
    priceCents: 2890,
  },
  {
    id: "refrigerante",
    categoryId: "bebidas",
    name: "Refrigerante lata 350 ml",
    description: "Informe o sabor na observação.",
    priceCents: 700,
  },
  {
    id: "suco",
    categoryId: "bebidas",
    name: "Suco 500 ml",
    description: "Informe o sabor na observação.",
    priceCents: 1000,
  },
  {
    id: "agua",
    categoryId: "bebidas",
    name: "Água 500 ml",
    description: "Com ou sem gás: informe na observação.",
    priceCents: 400,
  },
];
