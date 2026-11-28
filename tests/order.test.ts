import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { PRODUCTS, CATEGORIES, EXTRAS } from "../src/data/menu";
import { addLine, detailLines, itemCount, subtotalCents } from "../src/lib/cart";
import { formatPrice, parsePrice } from "../src/lib/format";
import { validateCustomer } from "../src/lib/validation";
import { buildOrderMessage, buildWhatsAppUrl } from "../src/lib/whatsapp";
import type { CustomerData } from "../src/types";

const customer: CustomerData = {
  name: "Maria",
  method: "delivery",
  street: "Rua A",
  number: "10",
  neighborhood: "Centro",
  complement: "",
  payment: "pix",
  changeFor: "",
  notes: "",
};

const burger = {
  productId: "classico",
  quantity: 1,
  doneness: "ao-ponto" as const,
  extraIds: ["bacon", "ovo"],
  notes: "",
};

describe("cardápio", () => {
  it("tem referências válidas e ids únicos", () => {
    assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
    for (const product of PRODUCTS) {
      assert.ok(CATEGORIES.some((c) => c.id === product.categoryId), product.id);
      assert.ok((product.extraIds ?? []).every((id) => EXTRAS.some((e) => e.id === id)), product.id);
    }
  });
});

describe("preços", () => {
  it("formata em reais", () => assert.equal(formatPrice(105050), "R$ 1.050,50"));

  it("interpreta valores digitados", () => {
    assert.equal(parsePrice("100"), 10000);
    assert.equal(parsePrice("50,5"), 5050);
    assert.equal(parsePrice("R$ 1.050,50"), 105050);
    assert.equal(parsePrice("abc"), null);
    assert.equal(parsePrice("10.5"), null);
  });
});

describe("carrinho", () => {
  it("agrupa combinações iguais, mesmo com adicionais em outra ordem", () => {
    const lines = addLine(addLine([], burger), { ...burger, extraIds: ["ovo", "bacon"] });
    assert.equal(lines.length, 1);
    assert.equal(lines[0]?.quantity, 2);
  });

  it("separa pontos diferentes", () => {
    const lines = addLine(addLine([], burger), { ...burger, doneness: "bem-passado" });
    assert.equal(lines.length, 2);
  });

  it("soma adicionais e limita a quantidade", () => {
    const detailed = detailLines(addLine([], { ...burger, quantity: 99 }));
    assert.equal(itemCount(detailed), 20);
    assert.equal(subtotalCents(detailed), (2990 + 600 + 300) * 20);
  });

  it("ignora produtos que saíram do cardápio", () => {
    assert.deepEqual(detailLines(addLine([], { ...burger, productId: "removido" })), []);
  });
});

describe("validação", () => {
  it("exige endereço só na entrega", () => {
    const empty = { ...customer, street: "", number: "", neighborhood: "" };
    assert.deepEqual(Object.keys(validateCustomer(empty, 1000)), ["street", "number", "neighborhood"]);
    assert.deepEqual(validateCustomer({ ...empty, method: "pickup" }, 1000), {});
  });

  it("recusa troco menor que o total", () => {
    const errors = validateCustomer({ ...customer, payment: "cash", changeFor: "5" }, 1000);
    assert.ok(errors.changeFor);
  });
});

describe("mensagem do WhatsApp", () => {
  const lines = detailLines(addLine([], { ...burger, notes: "sem *cebola*\npor favor" }));

  it("inclui itens, endereço e taxa a confirmar", () => {
    const message = buildOrderMessage(lines, customer, null);
    assert.match(message, /\*1x Clássico da Casa\* — R\$ 38,90/);
    assert.match(message, /Ponto: Ao ponto/);
    assert.match(message, /Adicionais: Bacon, Ovo/);
    assert.match(message, /Obs\.: sem cebola por favor/);
    assert.match(message, /Taxa de entrega: a confirmar/);
    assert.match(message, /Rua A, 10 - Centro/);
  });

  it("soma a taxa conhecida e informa o troco", () => {
    const message = buildOrderMessage(lines, { ...customer, payment: "cash", changeFor: "100" }, 500);
    assert.match(message, /\*Total: R\$ 43,90\*/);
    assert.match(message, /Troco para R\$ 100,00/);
  });

  it("não cobra entrega na retirada", () => {
    const message = buildOrderMessage(lines, { ...customer, method: "pickup" }, 500);
    assert.match(message, /\*Total: R\$ 38,90\*/);
    assert.doesNotMatch(message, /Rua A|Taxa de entrega/);
  });

  it("monta o link apenas com número válido", () => {
    assert.equal(buildWhatsAppUrl("oi", ""), null);
    assert.equal(
      buildWhatsAppUrl("oi & tchau", "+55 (31) 90000-0000"),
      "https://wa.me/5531900000000?text=oi%20%26%20tchau",
    );
  });
});
