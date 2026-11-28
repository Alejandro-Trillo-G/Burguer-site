/** Busca de endereço pelo CEP na API pública ViaCEP (não precisa de chave). */
export interface Address {
  street: string;
  neighborhood: string;
  city: string;
}

export function cepDigits(value: string): string {
  return value.replace(/\D/g, "").slice(0, 8);
}

export function formatCep(value: string): string {
  const digits = cepDigits(value);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

/** Retorna `null` quando o CEP não existe. */
export function parseViaCep(data: unknown): Address | null {
  if (typeof data !== "object" || data === null || "erro" in data) return null;
  const { logradouro, bairro, localidade } = data as Record<string, unknown>;
  if (typeof localidade !== "string" || !localidade) return null;

  return {
    street: typeof logradouro === "string" ? logradouro : "",
    neighborhood: typeof bairro === "string" ? bairro : "",
    city: localidade,
  };
}

export async function fetchAddress(cep: string, signal?: AbortSignal): Promise<Address | null> {
  const response = await fetch(`https://viacep.com.br/ws/${cepDigits(cep)}/json/`, { signal });
  if (!response.ok) throw new Error(`ViaCEP respondeu ${response.status}`);
  return parseViaCep(await response.json());
}
