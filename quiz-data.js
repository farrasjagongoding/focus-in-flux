/* ==========================================================
   DATA SOAL - satu paket per suasana audio
   Sumber: Bank Soal 25 Kejogjaan (Level Kebisingan) v2
   - mood     : nama suasana (tampil di halaman hasil)
   - duration : lama timer total untuk seluruh soal, dalam DETIK
   - question : teks soal; baris dipecah dengan \n agar muat di kartu
   - options  : 4 pilihan (A, B, C, D)
   - answer   : huruf jawaban benar
   Jumlah soal tiap paket bebas; "DARI N SOAL" ikut menyesuaikan.
   ========================================================== */
window.QUIZ_SETS = {
    /* SET 1: Jam berdetak pelan (level 1: paling tenang) */
    set1: {
        mood: "Jam berdetak pelan",
        duration: 300,
        questions: [
            {
                question: [
                    "Kereta Prameks berangkat dari Stasiun Tugu Yogyakarta pukul 07.45 pagi.",
                    "Penumpang wajib sudah berada di dalam peron 20 menit sebelum kereta",
                    "berangkat, dan proses pemeriksaan tiket memakan waktu 10 menit.",
                    "",
                    "Pertanyaan: Pukul berapa paling lambat Bima harus tiba di loket",
                    "pemeriksaan tiket?"
                ].join("\n"),
                options: ["07.05", "07.15", "07.25", "07.35"],
                answer: "B"
            },
            {
                question: [
                    "Nenek membeli 2 kotak bakpia seharga Rp15.000 per kotak dan 2 kotak",
                    "yangko seharga Rp10.000 per kotak. Karena membeli lebih dari 3 kotak,",
                    "Nenek mendapat potongan harga Rp5.000.",
                    "",
                    "Pertanyaan: Jika Nenek membayar dengan uang Rp50.000, berapa",
                    "kembalian yang diterima Nenek?"
                ].join("\n"),
                options: ["Rp0 (Uang pas)", "Rp5.000", "Rp10.000", "Rp15.000"],
                answer: "B"
            },
            {
                question: [
                    "Dalam garis lurus dari selatan ke utara, Keraton Yogyakarta terletak di",
                    "sebelah selatan Titik Nol Kilometer. Tugu Jogja terletak di sebelah utara",
                    "Stasiun Tugu, sedangkan Stasiun Tugu berada di sebelah utara Titik Nol",
                    "Kilometer.",
                    "",
                    "Pertanyaan: Urutan tempat dari yang paling selatan ke paling utara adalah..."
                ].join("\n"),
                options: ["Keraton – Stasiun Tugu – Titik Nol – Tugu Jogja", "Keraton – Titik Nol – Stasiun Tugu – Tugu Jogja", "Tugu Jogja – Stasiun Tugu – Titik Nol – Keraton", "Titik Nol – Keraton – Stasiun Tugu – Tugu Jogja"],
                answer: "B"
            },
            {
                question: [
                    "Sebanyak 15 wisatawan berkunjung ke Taman Sari dan ingin berkeliling",
                    "memakai becak kayuh. Tersedia 6 becak, namun 1 becak sedang diperbaiki.",
                    "Setiap becak maksimal hanya boleh dinaiki 2 penumpang.",
                    "",
                    "Pertanyaan: Berapa orang wisatawan yang masih belum kebagian tempat",
                    "duduk di becak?"
                ].join("\n"),
                options: ["2 orang", "3 orang", "4 orang", "5 orang"],
                answer: "D"
            },
            {
                question: [
                    "Tiket masuk Museum Benteng Vredeburg adalah Rp3.000 untuk anak-anak",
                    "dan Rp5.000 untuk dewasa, sedangkan anak di bawah 5 tahun gratis. Ayah",
                    "dan Ibu datang membawa Raka (10 tahun), Dinda (7 tahun), dan adik bayi (3",
                    "tahun).",
                    "",
                    "Pertanyaan: Berapa total biaya tiket yang harus dibayar seluruh keluarga",
                    "tersebut?"
                ].join("\n"),
                options: ["Rp13.000", "Rp16.000", "Rp19.000", "Rp21.000"],
                answer: "B"
            }
        ]
    },
    /* SET 2: Rintik hujan (level 2: tenang-sedang) */
    set2: {
        mood: "Rintik hujan",
        duration: 300,
        questions: [
            {
                question: [
                    "Rintik hujan mulai turun di Malioboro pukul 15.20 sore. Siti berteduh di Teras",
                    "Malioboro selama 40 menit sampai hujan reda, lalu berjalan kaki 15 menit",
                    "menuju halte bus.",
                    "",
                    "Pertanyaan: Pukul berapa Siti tiba di halte bus?"
                ].join("\n"),
                options: ["16.00", "16.10", "16.15", "16.25"],
                answer: "C"
            },
            {
                question: [
                    "Saat hujan di dekat Stasiun Lempuyangan, Rina memesan 3 bungkus nasi",
                    "kucing seharga Rp3.000 per bungkus, 2 tusuk sate telur seharga Rp2.000",
                    "per tusuk, dan 1 gelas wedang jahe hangat seharga Rp4.000.",
                    "",
                    "Pertanyaan: Berapa total uang yang harus dibayar Rina?"
                ].join("\n"),
                options: ["Rp15.000", "Rp17.000", "Rp19.000", "Rp20.000"],
                answer: "B"
            },
            {
                question: [
                    "Saat hujan turun, udara di Kaliurang terasa lebih dingin daripada di Tugu",
                    "Jogja. Sementara itu, udara di Pantai Parangtritis terasa lebih hangat",
                    "dibandingkan di Tugu Jogja.",
                    "",
                    "Pertanyaan: Tempat manakah yang memiliki udara paling dingin?"
                ].join("\n"),
                options: ["Tugu Jogja", "Pantai Parangtritis", "Kaliurang", "Sama dinginnya"],
                answer: "C"
            },
            {
                question: [
                    "Petugas di Candi Prambanan menyiapkan 24 jas hujan plastik untuk 3",
                    "kelompok wisatawan. Jika setiap kelompok berisi 6 orang dan",
                    "masing-masing mendapat 1 jas hujan.",
                    "",
                    "Pertanyaan: Berapa sisa jas hujan plastik yang masih disimpan petugas?"
                ].join("\n"),
                options: ["4 jas hujan", "6 jas hujan", "8 jas hujan", "10 jas hujan"],
                answer: "B"
            },
            {
                question: [
                    "Di Alun-Alun Utara tersedia sewa payung seharga Rp5.000 per payung.",
                    "Dalam satu rombongan ada 6 orang, tetapi 2 orang sudah membawa jas",
                    "hujan sendiri.",
                    "",
                    "Pertanyaan: Berapa total biaya sewa payung untuk rombongan tersebut?"
                ].join("\n"),
                options: ["Rp15.000", "Rp20.000", "Rp25.000", "Rp30.000"],
                answer: "B"
            }
        ]
    },
    /* SET 3: Aktivitas kantor (level 3: sedang) */
    set3: {
        mood: "Aktivitas kantor",
        duration: 300,
        questions: [
            {
                question: [
                    "Kelas membatik di Kampung Batik Giriloyo berlangsung selama 2 jam 30",
                    "menit. Jika kelas tersebut selesai pada pukul 11.30 siang.",
                    "",
                    "Pertanyaan: Pukul berapa kelas membatik dimulai?"
                ].join("\n"),
                options: ["08.30", "09.00", "09.30", "10.00"],
                answer: "B"
            },
            {
                question: [
                    "Ayah membeli suvenir khas Kotagede berupa 2 gantungan kunci perak",
                    "seharga Rp12.000 per buah dan 1 pembatas buku batik seharga Rp6.000.",
                    "",
                    "Pertanyaan: Jika Ayah membayar dengan uang Rp30.000, berapa",
                    "kembaliannya?"
                ].join("\n"),
                options: ["Rp0 (Uang pas)", "Rp2.000", "Rp4.000", "Rp6.000"],
                answer: "A"
            },
            {
                question: [
                    "Di bengkel gerabah Kasongan, tanah liat dibentuk di meja putar terlebih",
                    "dahulu sebelum dijemur. Setelah kering dijemur, gerabah dibakar di tungku",
                    "lalu dicat.",
                    "",
                    "Pertanyaan: Proses apa yang dilakukan tepat sebelum gerabah dibakar di",
                    "tungku?"
                ].join("\n"),
                options: ["Dibentuk di meja putar", "Dijemur hingga kering", "Dicat warna-warni", "Dikemas ke kardus"],
                answer: "B"
            },
            {
                question: [
                    "Di sanggar seni Bantul, ada 18 anak yang mengikuti kelas melukis topeng.",
                    "Jika tersedia 3 meja panjang dan setiap meja diisi anak sama banyak.",
                    "",
                    "Pertanyaan: Berapa jumlah anak di setiap meja panjang?"
                ].join("\n"),
                options: ["4 anak", "5 anak", "6 anak", "9 anak"],
                answer: "C"
            },
            {
                question: [
                    "Setiap 1 kardus besar berisi 4 kotak bakpia kacang hijau dan 2 kotak bakpia",
                    "cokelat. Petugas sudah mengemas 3 kardus besar.",
                    "",
                    "Pertanyaan: Berapa total kotak bakpia cokelat saja yang sudah dikemas?"
                ].join("\n"),
                options: ["4 kotak", "6 kotak", "12 kotak", "18 kotak"],
                answer: "B"
            }
        ]
    },
    /* SET 4: Orang berdiskusi (level 4: ramai) */
    set4: {
        mood: "Orang berdiskusi",
        duration: 300,
        questions: [
            {
                question: [
                    "Ibu tiba di Pasar Beringharjo pukul 07.30 pagi. Ibu berbelanja selama 1 jam",
                    "15 menit, lalu sarapan selama 15 menit.",
                    "",
                    "Pertanyaan: Pukul berapa Ibu selesai sarapan?"
                ].join("\n"),
                options: ["08.45", "09.00", "09.15", "09.30"],
                answer: "B"
            },
            {
                question: [
                    "Di Pasar Kranggan, Rani membeli 4 klepon seharga Rp1.000 per buah dan 3",
                    "getuk seharga Rp2.000 per buah.",
                    "",
                    "Pertanyaan: Berapa total harga jajanan yang dibeli Rani?"
                ].join("\n"),
                options: ["Rp8.000", "Rp9.000", "Rp10.000", "Rp12.000"],
                answer: "C"
            },
            {
                question: [
                    "Di antrean warung gudeg, Tono berdiri di belakang Laras. Bayu berdiri di",
                    "depan Laras, dan Nisa berdiri paling belakang.",
                    "",
                    "Pertanyaan: Siapakah yang berada di antrean paling depan?"
                ].join("\n"),
                options: ["Tono", "Laras", "Bayu", "Nisa"],
                answer: "C"
            },
            {
                question: [
                    "Nelayan Pantai Depok menangkap 20 ekor ikan kakap dan membaginya ke",
                    "dalam 4 keranjang sama banyak. Lalu 1 keranjang langsung terjual.",
                    "",
                    "Pertanyaan: Berapa ekor ikan kakap yang tersisa?"
                ].join("\n"),
                options: ["5 ekor", "10 ekor", "15 ekor", "16 ekor"],
                answer: "C"
            },
            {
                question: [
                    "Toko oleh-oleh memberi gratis 1 bungkus geplak setiap beli 3 kotak yangko.",
                    "Ibu membeli 6 kotak yangko dan 2 bungkus peyek.",
                    "",
                    "Pertanyaan: Berapa bungkus geplak gratis yang didapat Ibu?"
                ].join("\n"),
                options: ["1 bungkus", "2 bungkus", "3 bungkus", "4 bungkus"],
                answer: "B"
            }
        ]
    },
    /* SET 5: Kemacetan di kota (level 5: paling bising) */
    set5: {
        mood: "Kemacetan di kota",
        duration: 300,
        questions: [
            {
                question: [
                    "Bus wisata berangkat pukul 13.00 siang. Perjalanan normal memakan waktu",
                    "1 jam, tetapi bus terjebak macet selama 20 menit.",
                    "",
                    "Pertanyaan: Pukul berapa bus sampai di tujuan?"
                ].join("\n"),
                options: ["14.00", "14.10", "14.20", "14.30"],
                answer: "C"
            },
            {
                question: [
                    "Keluarga Andi menyewa 2 becak kayuh menuju Titik Nol Kilometer. Ongkos",
                    "satu becak adalah Rp15.000.",
                    "",
                    "Pertanyaan: Jika Ayah membayar Rp50.000, berapa kembaliannya?"
                ].join("\n"),
                options: ["Rp10.000", "Rp15.000", "Rp20.000", "Rp25.000"],
                answer: "C"
            },
            {
                question: [
                    "Tugu Jogja berada di sebelah utara Stasiun Tugu. Stasiun Tugu berada di",
                    "sebelah utara Keraton Yogyakarta.",
                    "",
                    "Pertanyaan: Tempat manakah yang letaknya paling utara?"
                ].join("\n"),
                options: ["Keraton Yogyakarta", "Stasiun Tugu", "Tugu Jogja", "Alun-Alun Kidul"],
                answer: "C"
            },
            {
                question: [
                    "Ada 12 wisatawan ingin naik andong di Malioboro. Setiap 1 andong maksimal",
                    "dinaiki 4 orang penumpang.",
                    "",
                    "Pertanyaan: Berapa jumlah andong yang dibutuhkan?"
                ].join("\n"),
                options: ["2 andong", "3 andong", "4 andong", "5 andong"],
                answer: "B"
            },
            {
                question: [
                    "Tarif bus Trans Jogja adalah Rp3.600 untuk umum dan Rp100 untuk pelajar",
                    "berseragam. Damar (pelajar berseragam) naik bus bersama Ayah dan",
                    "Ibunya.",
                    "",
                    "Pertanyaan: Berapa orang yang membayar tarif umum Rp3.600?"
                ].join("\n"),
                options: ["1 orang", "2 orang", "3 orang", "Tidak ada"],
                answer: "B"
            }
        ]
    }
};