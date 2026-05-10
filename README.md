Deskripsi

Forum Mahasiswa adalah aplikasi web sederhana untuk diskusi antar pengguna. Pengguna dapat membuat postingan, memberikan komentar, serta mengelola konten mereka sendiri setelah login. Aplikasi ini dibangun menggunakan arsitektur fullstack dengan frontend Next.js dan backend Express.js.

Tech Stack
Next.js (Frontend)
Express.js (Backend)
Prisma ORM
MySQL Database
JWT Authentication
Tailwind CSS

Cara Menjalankan Backend Secara Lokal
1. Clone Repository

2. Install Dependencies
npm install

3. Setup Environment
Buat file .env di folder backend:
DATABASE_URL="mysql://root:@localhost:3306/forum_db"
JWT_SECRET="secretkey"
PORT=3001
CLIENT_URL=sesuai domain

4. Setup Database Prisma
npx prisma migrate dev
npx prisma generate

5. Jalankan Server Backend
npm run dev