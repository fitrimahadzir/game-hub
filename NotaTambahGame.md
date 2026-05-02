# Panduan Menambah Permainan Baru ke GameHub

Untuk menambah permainan baru ke dalam aplikasi ini, anda perlu mengikuti langkah-langkah di bawah:

## 1. Sediakan Fail Permainan
Letakkan fail permainan anda (HTML, CSS, dan JS) di dalam folder `public/game/`.
*   **Contoh**: Jika anda ingin menambah permainan bertajuk "Space Invaders", cipta folder baru di `/public/game/space-invaders/` dan letakkan fail `index.html` anda di situ.
*   **Penting**: Pastikan semua aset (imej/bunyi) dalam permainan tersebut menggunakan *relative path* supaya ia boleh dibaca dengan betul oleh pelayar web.

## 2. Daftar Permainan dalam Kod
Anda perlu mendaftarkan maklumat permainan tersebut ke dalam fail `src/constants.ts` supaya ia muncul di Dashboard.

1.  Buka fail `/src/constants.ts`.
2.  Tambah objek baru ke dalam senarai `GAMES`. Contoh format:

```typescript
{
  id: 'lantai-guess', // ID unik untuk URL (pastikan unik)
  title: 'Lantai Guess', // Nama yang akan dipaparkan pada kad
  description: 'Khas untuk streamer buat game interaksi bersama viewer', // Penerangan ringkas permainan
  thumbnail: 'https://picsum.photos/seed/space/400/300', // Imej pratonton
  category: 'Puzzle', // Kategori (Puzzle, Action, Casual, Arcade)
  path: '/game/lantaiguess/index.html', // Lokasi fail HTML yang anda simpan di langkah 1
},
```

## 3. Kemas Kini Kategori (Jika Perlu)
Jika permainan baru anda menggunakan kategori yang belum wujud dalam sistem:

1.  **Langkah A**: Buka `/src/types.ts` dan tambah nama kategori baru ke dalam jenis `category` di interface `Game`.
2.  **Langkah B**: Buka `/src/constants.ts` dan tambah nama kategori tersebut ke dalam array `CATEGORIES`.

---

**Nota Tambahan**: 
Jika anda mempunyai kod permainan (seperti fail HTML tunggal), anda boleh memuat naik fail tersebut ke folder yang dinyatakan di atas, dan sistem akan memaparkannya secara automatik melalui `iframe` apabila pengguna menekan butang "Play Now".
