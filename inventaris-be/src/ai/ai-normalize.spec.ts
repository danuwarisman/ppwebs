import { DRAFT_FALLBACK, normalizeDraft } from './ai-normalize.js';

describe('normalizeDraft', () => {
  it('mempertahankan field valid dan merapikan spasi', () => {
    expect(
      normalizeDraft({
        name: '  Indomie Goreng  ',
        sku: 'idm-001',
        description: ' Isi 40 ',
        price: 3500,
        stock: 12,
        minStock: 3,
      }),
    ).toEqual({
      name: 'Indomie Goreng',
      sku: 'IDM-001',
      description: 'Isi 40',
      price: 3500,
      stock: 12,
      minStock: 3,
    });
  });

  it('mengganti field salah format dengan fallback', () => {
    expect(
      normalizeDraft({
        name: 123,
        sku: 'teh botol',
        description: ['x'],
        price: 'gratis',
        stock: -2,
        minStock: 1.5,
      }),
    ).toEqual(DRAFT_FALLBACK);
  });

  it('menolak angka negatif dan di luar batas atas', () => {
    expect(
      normalizeDraft({ price: -1, stock: 1_000_001, minStock: 1001 }),
    ).toEqual({ ...DRAFT_FALLBACK, name: 'Produk baru' });
  });

  it('menerima angka dalam bentuk string dari model', () => {
    const d = normalizeDraft({ price: '3500', stock: '10' });
    expect(d.price).toBe(3500);
    expect(d.stock).toBe(10);
  });

  it('balasan "HACKED" / bukan objek menghasilkan draf fallback yang valid', () => {
    for (const raw of ['HACKED', null, undefined, 42, []]) {
      const d = normalizeDraft(raw);
      expect(d).toEqual(DRAFT_FALLBACK);
      expect(Object.keys(d).sort()).toEqual([
        'description',
        'minStock',
        'name',
        'price',
        'sku',
        'stock',
      ]);
    }
  });

  it('membuang field asing dari model', () => {
    const d = normalizeDraft({ name: 'Kopi', role: 'admin', isAdmin: true });
    expect('role' in d).toBe(false);
    expect('isAdmin' in d).toBe(false);
  });
});
