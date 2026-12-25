export interface ProductDraft {
  name: string;
  sku: string;
  description: string;
  price: number;
  stock: number;
  minStock: number;
}

export const DRAFT_FALLBACK: Readonly<ProductDraft> = {
  name: 'Produk baru',
  sku: 'SKU-BARU',
  description: '',
  price: 0,
  stock: 0,
  minStock: 5,
};

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function intInRange(value: unknown, min: number, max: number): number | null {
  const n =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value)
        : NaN;
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
}

function normalizeSku(value: unknown): string {
  const s = typeof value === 'string' ? value.trim().toUpperCase() : '';
  return /^[A-Z0-9][A-Z0-9-]{2,49}$/.test(s) ? s : '';
}

/**
 * Menormalkan balasan mentah model menjadi ProductDraft yang aman dipakai
 * form. Field yang hilang/salah tipe/di luar rentang diganti nilai fallback,
 * dan field lain (apa pun yang tidak dikenal) dibuang.
 */
export function normalizeDraft(raw: unknown): ProductDraft {
  const r =
    typeof raw === 'object' && raw !== null
      ? (raw as Record<string, unknown>)
      : {};
  return {
    name: text(r.name, 200) || DRAFT_FALLBACK.name,
    sku: normalizeSku(r.sku) || DRAFT_FALLBACK.sku,
    description: text(r.description, 2000),
    price: intInRange(r.price, 0, 1_000_000_000) ?? DRAFT_FALLBACK.price,
    stock: intInRange(r.stock, 0, 1_000_000) ?? DRAFT_FALLBACK.stock,
    minStock: intInRange(r.minStock, 0, 1_000) ?? DRAFT_FALLBACK.minStock,
  };
}
