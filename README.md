# CuacaKita - Aplikasi Monolith dengan Public API

CuacaKita adalah aplikasi monolith sederhana yang dibuat untuk tugas implementasi API. Aplikasi ini mengambil data dari Public API Open-Meteo untuk menampilkan cuaca berdasarkan nama kota.

## Studi Kasus

Studi kasus yang dipilih adalah pencarian cuaca kota. Pengguna dapat memasukkan nama kota, lalu sistem akan menampilkan suhu saat ini, kelembapan, kecepatan angin, kondisi cuaca, koordinat lokasi, dan prakiraan cuaca 5 hari.

## Public API yang Digunakan

1. Open-Meteo Geocoding API  
   Digunakan untuk mencari koordinat latitude dan longitude berdasarkan nama kota.

2. Open-Meteo Forecast API  
   Digunakan untuk mengambil data cuaca saat ini dan prakiraan cuaca berdasarkan koordinat.

API ini tidak membutuhkan API key.

## Arsitektur Aplikasi

Aplikasi ini termasuk monolith karena seluruh komponen berada dalam satu project:

- Routing
- Tampilan halaman
- Validasi input
- Pemanggilan API eksternal
- Pengolahan data respons API
- Endpoint JSON lokal

## Teknologi

- Node.js
- Express.js
- EJS
- CSS
- Open-Meteo Public API

## Struktur Folder

```text
tugas-api-monolith-cuaca/
├── public/
│   └── style.css
├── views/
│   └── index.ejs
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Cara Menjalankan Project

1. Clone repository:

```bash
git clone https://github.com/username/tugas-api-monolith-cuaca.git
cd tugas-api-monolith-cuaca
```

2. Install dependency:

```bash
npm install
```

3. Jalankan aplikasi:

```bash
npm start
```

4. Buka browser:

```text
http://localhost:3000
```

## Contoh Penggunaan

Masukkan nama kota pada form, misalnya:

```text
Surabaya
```

Aplikasi akan menampilkan data cuaca dari API.

## Endpoint Lokal

Selain tampilan web, aplikasi juga menyediakan endpoint JSON lokal:

```text
GET /api/weather?city=Surabaya
```

Contoh respons:

```json
{
  "status": "success",
  "data": {
    "city": "Surabaya",
    "country": "Indonesia",
    "current": {
      "temperature": 30.4,
      "humidity": 70,
      "windSpeed": 12.5,
      "weatherLabel": "Berawan sebagian"
    }
  }
}
```

## Alur Sistem

1. Pengguna memasukkan nama kota.
2. Sistem mengirim nama kota ke Open-Meteo Geocoding API.
3. API mengembalikan latitude dan longitude.
4. Sistem memakai latitude dan longitude untuk mengambil data dari Open-Meteo Forecast API.
5. Data cuaca diproses di server.
6. Hasil ditampilkan pada halaman web.

## Kesimpulan

Aplikasi ini menunjukkan implementasi Public API pada aplikasi monolith sederhana. Semua proses utama berada dalam satu aplikasi, sehingga mudah dipahami dan cocok untuk tugas dasar integrasi API.
