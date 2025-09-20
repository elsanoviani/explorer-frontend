# explorer-frontend

README Frontend – Windows Explorer Project (Bun + Vue 3 + Vite)
1. Clone Repository
```sh
git clone https://github.com/elsanoviani/explorer-frontend.git
cd explorer-frontend
```

2. Install Dependencies
```sh
Pastikan Bun sudah terinstall. Lalu jalankan:
bun install
```

Bun akan membaca package.json dan menginstall semua dependency.

3. Environment Variables
```sh
Buat file .env berdasarkan contoh .env.example:

cp .env.example .env
```

Buka .env dan sesuaikan URL backend:
```sh
VITE_API_BASE_URL=http://localhost:3000
```

Catatan: Frontend akan memanggil API backend melalui URL ini.

4. Run Frontend

Jalankan development server dengan Bun:
```sh
bun dev
```
```sh
Biasanya server berjalan di http://localhost:5173 (Vite default).

Buka browser dan akses URL di atas.
```

Notes 

### Type-Check, Compile and Minify for Production

```sh
bun run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
bun lint
```
