# 📘 Kuis Pilihan Ganda – Hari Ke-8  
Berikut daftar soal beserta jawaban yang benar.

---

### **1. Relasi antara "Penulis" dan "Buku" (Satu penulis bisa menulis banyak buku) adalah...**  
**Jawaban: b. One-to-Many**

---

### **2. Apa fungsi `FOREIGN KEY`?**  
**Jawaban: b. Menghubungkan satu tabel ke tabel lain**

---

### **3. Jika kita ingin mengambil data dari dua tabel yang saling berhubungan, kita menggunakan perintah...**  
**Jawaban: c. JOIN**

---

### **4. Jenis JOIN yang hanya menampilkan data jika kedua tabel memiliki pasangan adalah...**  
**Jawaban: c. INNER JOIN**

---

### **5. Apa yang terjadi pada `LEFT JOIN` jika data di tabel kanan tidak ditemukan?**  
**Jawaban: b. Data tabel kanan berisi `NULL`**

---

### **6. Fungsi agregasi untuk menghitung jumlah baris data adalah...**  
**Jawaban: c. COUNT()**

---

### **7. Perintah `GROUP BY` biasanya digunakan bersamaan dengan...**  
**Jawaban: c. Fungsi Agregasi (COUNT, SUM, dll)**

---

### **8. Untuk memfilter hasil setelah melakukan `GROUP BY`, kita menggunakan...**  
**Jawaban: b. HAVING**

---

### **9. Apa kegunaan `LIMIT` dan `OFFSET`?**  
**Jawaban: c. Untuk Pagination (Halaman)**

---

### **10. Dalam relasi Many-to-Many, kita membutuhkan...**  
**Jawaban: c. 3 Tabel (1 tabel pivot/penghubung)**

---




toko_laptop_db=# CREATE TABLE categories (
toko_laptop_db(#     id SERIAL PRIMARY KEY,
toko_laptop_db(#     name VARCHAR(100) NOT NULL
toko_laptop_db(# );
ERROR:  relation "categories" already exists
toko_laptop_db=# ALTER TABLE items
toko_laptop_db-# ADD COLUMN category_id INT;
ERROR:  column "category_id" of relation "items" already exists
toko_laptop_db=# ALTER TABLE items
toko_laptop_db-# ADD CONSTRAINT fk_category
toko_laptop_db-# FOREIGN KEY (category_id)
toko_laptop_db-# REFERENCES categories(id)
toko_laptop_db-# ON DELETE SET NULL;
ALTER TABLE
toko_laptop_db=# INSERT INTO categories (name) VALUES
toko_laptop_db-# ('Laptop'),
toko_laptop_db-# ('Mouse'),
toko_laptop_db-# ('Keyboard');
INSERT 0 3
toko_laptop_db=# UPDATE items SET category_id = 1 WHERE id IN (1, 2);
UPDATE 2
toko_laptop_db=# UPDATE items SET category_id = 2 WHERE id = 3;
UPDATE 1
toko_laptop_db=# UPDATE items SET category_id = 3 WHERE id = 4;
UPDATE 1
toko_laptop_db=# SELECT
toko_laptop_db-#     items.id,
toko_laptop_db-#     items.name AS item_name,
toko_laptop_db-#     items.price,
toko_laptop_db-#     categories.name AS category_name
toko_laptop_db-# FROM items
toko_laptop_db-# JOIN categories ON categories.id = items.category_id;
 id  |            item_name            |    price    | category_name
-----+---------------------------------+-------------+---------------
   5 | MacBook Pro M2                  | 24900000.00 | Laptop
   6 | HP Omen 16                      | 19000000.00 | Laptop
   7 | Dell XPS 13                     | 21000000.00 | Laptop
   8 | MSI Modern 14                   |  8500000.00 | Laptop
   9 | Lenovo Legion 5                 | 18500000.00 | Laptop
  10 | Asus TUF Gaming A15             | 16500000.00 | Laptop
  11 | Logitech M331                   |   175000.00 | Mouse
  12 | Razer Viper Mini                |   350000.00 | Mouse
  13 | Fantech X9 Thor                 |   150000.00 | Mouse
  14 | Logitech G102                   |   250000.00 | Mouse
  15 | Rexus Xierra S5                 |   120000.00 | Mouse
  16 | Steelseries Rival 3             |   480000.00 | Mouse
  17 | Razer DeathAdder Essential      |   450000.00 | Mouse
  18 | Fantech P30                     |    50000.00 | Mouse
  19 | Logitech MX Master 3            |  1500000.00 | Mouse
  20 | Rexus Arka LX3                  |   175000.00 | Mouse
  21 | Keychron K2                     |   850000.00 | Keyboard
  22 | Keychron K6                     |   890000.00 | Keyboard
  23 | Royal Kludge RK61               |   450000.00 | Keyboard
  24 | Razer BlackWidow X              |  1600000.00 | Keyboard
  25 | Corsair K70                     |  1900000.00 | Keyboard
  26 | Logitech K380                   |   300000.00 | Keyboard
  27 | Fantech Maxfit61                |   350000.00 | Keyboard
  28 | Ducky One 2 Mini                |  1350000.00 | Keyboard
  29 | Varmilo VA87M                   |  1750000.00 | Keyboard
  30 | Keychron V1                     |  1100000.00 | Keyboard
  31 | Samsung 24 Inch IPS             |  1700000.00 | Monitor
toko_laptop_db=# SELECT
toko_laptop_db-#     categories.name AS category_name,
toko_laptop_db-#     COUNT(items.id) AS total_items
toko_laptop_db-# FROM categories
toko_laptop_db-# LEFT JOIN items ON items.category_id = categories.id
toko_laptop_db-# GROUP BY categories.name;
 category_name | total_items
---------------+-------------
 Laptop Stand  |          10
 Webcam        |          10
 Printer       |          10
 Cooling Pad   |          10
 Mouse         |          11
 USB Hub       |          10
 Keyboard      |          11
 Monitor       |          10
 Laptop        |           8
 Headset       |          10
(10 rows)


toko_laptop_db=# SELECT
toko_laptop_db-#     categories.name AS category_name,
toko_laptop_db-#     MAX(items.price) AS highest_price
toko_laptop_db-# FROM categories
toko_laptop_db-# JOIN items ON items.category_id = categories.id
toko_laptop_db-# GROUP BY categories.name
toko_laptop_db-# ORDER BY highest_price DESC
toko_laptop_db-# LIMIT 1;
 category_name | highest_price
---------------+---------------
 Laptop        |   24900000.00
(1 row)



