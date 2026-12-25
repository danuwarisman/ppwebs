# Laporan Praktikum PPWEB Modul 12: Testing dan Optimisasi Performa

- Nama: Danu Warisman
- NIM: 103122400041
- Kelas: S1SE-08-02

## 1. `npm test`

Test Files 5 passed (5), Tests 37 passed (37).

![npm test](laporan/modul12/01-npm-test.png)

## 2. `npx tsc --noEmit`

Tanpa output.

![npx tsc --noEmit](laporan/modul12/02-tsc-noemit.png)

## 3. `npm run lint`

0 warning, 0 error (34 file).

![npm run lint](laporan/modul12/03-npm-run-lint.png)

## 4. `npm run test:cov`

All files 53,1% Stmts. Service 100% (auth.service.ts, categories.service.ts, products.service.ts), main.ts, filter, dan strategy 0%. Laporan HTML: `coverage/index.html`.

![npm run test:cov](laporan/modul12/04-npm-run-test-cov.png)

## 5. `npx prisma migrate dev --name add_product_indexes`

Migrasi `20261224171515_add_product_indexes` dibuat dan diterapkan, berisi dua `CREATE INDEX`:

- `products_categoryId_idx` ON `"products"("categoryId")`
- `products_createdAt_idx` ON `"products"("createdAt")`

![npx prisma migrate dev --name add_product_indexes](laporan/modul12/05-prisma-migrate-dev.png)

## 6. `npm run test:e2e` (dua kali)

Test Files 2 passed (2), Tests 32 passed (32), run pertama:

![npm run test:e2e run 1](laporan/modul12/06-test-e2e-run1.png)

Run kedua:

![npm run test:e2e run 2](laporan/modul12/07-test-e2e-run2.png)

Prisma Studio setelah dua run: tabel User, Category, Product tidak menyisakan data `e2e-...` (semua 0 baris).

![Prisma Studio](laporan/modul12/08-prisma-studio.png)

## 7. EXPLAIN ANALYZE (Bab 8)

Sebelum index: semua query masih `Parallel Seq Scan`:

![EXPLAIN ANALYZE sebelum index](laporan/modul12/09-explain-before.png)

Sesudah index: `Index Scan Backward using "products_createdAt_idx"` dan `Bitmap Index Scan on "products_categoryId_idx"`:

![EXPLAIN ANALYZE sesudah index](laporan/modul12/10-explain-after.png)
