psql -U postgres
Password for user postgres:

psql (18.1)
WARNING: Console code page (437) differs from Windows code page (1252)
         8-bit characters might not work correctly. See psql reference
         page "Notes for Windows users" for details.
Type "help" for help.

postgres=# CREATE DATABASE toko_laptop_db;
CREATE DATABASE
postgres=# CREATE TABLE items (  id SERIAL PRIMARY KEY,  name VARCHAR(100) NOT NULL,  category VARCHAR(50) NOT NULL,  price DECIMAL(12, 2) NOT NULL, is_active BOOLEAN DEFAULT TRUE  );
CREATE TABLE
postgres=# INSERT INTO items (name, category, price, is_active)  VALUES  ('Asus ROG Strix G15', 'Laptop', 22500000, TRUE),  ('Logitech MX Master 3S', 'Mouse', 1600000, TRUE),  ('Dell XPS 13', 'Laptop', 18500000, TRUE),  ('Sony WH-1000XM5', 'Headphone', 5300000, TRUE),  ('HP Pavilion Gaming', 'Laptop', 14500000, TRUE);
INSERT 0 5
postgres=# SELECT * FROM items
postgres-# WHERE price > 5000000;
 id |        name        | category  |    price    | is_active
----+--------------------+-----------+-------------+-----------
  1 | Asus ROG Strix G15 | Laptop    | 22500000.00 | t
  3 | Dell XPS 13        | Laptop    | 18500000.00 | t
  4 | Sony WH-1000XM5    | Headphone |  5300000.00 | t
  5 | HP Pavilion Gaming | Laptop    | 14500000.00 | t
(4 rows)


postgres=# SELECT * FROM items
postgres-# WHERE category = 'Laptop';
 id |        name        | category |    price    | is_active
----+--------------------+----------+-------------+-----------
  1 | Asus ROG Strix G15 | Laptop   | 22500000.00 | t
  3 | Dell XPS 13        | Laptop   | 18500000.00 | t
  5 | HP Pavilion Gaming | Laptop   | 14500000.00 | t
(3 rows)


postgres=# UPDATE items
postgres-# SET price = 21000000
postgres-# WHERE id = 1;
UPDATE 1
postgres=# DELETE FROM items
postgres-# WHERE price = (
postgres(#     SELECT price FROM items ORDER BY price ASC LIMIT 1
postgres(# );
DELETE 1
postgres=#

# 📘 Kuis Pilihan Ganda – Jawaban Lengkap

## 1. Apa kepanjangan dari SQL?
a. Structured Question Language  
b. Structured Query Language  
c. Simple Query Language  
d. System Query Logic  

**Jawaban: b. Structured Query Language**

---

## 2. Manakah yang termasuk database Relasional (SQL)?
a. MongoDB  
b. Redis  
c. PostgreSQL  
d. Firebase  

**Jawaban: c. PostgreSQL**

---

## 3. Perintah untuk mengambil data dari tabel adalah...
a. GET  
b. FETCH  
c. SELECT  
d. PULL  

**Jawaban: c. SELECT**

---

## 4. Tipe data yang paling tepat untuk menyimpan harga barang agar presisi adalah...
a. INT  
b. FLOAT  
c. DECIMAL  
d. TEXT  

**Jawaban: c. DECIMAL**

---

## 5. Apa fungsi `PRIMARY KEY` pada sebuah tabel?
a. Agar kolom bisa kosong  
b. Sebagai pengenal unik setiap baris data  
c. Untuk mengurutkan data secara otomatis  
d. Untuk menghapus data  

**Jawaban: b. Sebagai pengenal unik setiap baris data**

---

## 6. Query untuk menampilkan data produk yang stoknya habis (0) adalah...
a. `SELECT * FROM products WHERE stock = 0;`  
b. `SELECT * FROM products WHERE stock IS NULL;`  
c. `SELECT * FROM products WHERE stock != 0;`  
d. `GET products WHERE stock = 0;`  

**Jawaban: a. `SELECT * FROM products WHERE stock = 0;`**

---

## 7. Perintah `ORDER BY price DESC` artinya...
a. Urutkan harga dari termurah ke termahal  
b. Urutkan harga dari termahal ke termurah  
c. Hapus data harga  
d. Ambil data harga saja  

**Jawaban: b. Urutkan harga dari termahal ke termurah**

---

## 8. Apa yang terjadi jika kita menjalankan `DELETE FROM products;` tanpa `WHERE`?
a. Error, tidak boleh delete semua  
b. Hanya satu data yang terhapus  
c. Semua data di tabel products akan terhapus  
d. Tabel products akan hilang (ter-drop)  

**Jawaban: c. Semua data di tabel products akan terhapus**

---

## 9. Untuk mengubah data yang sudah ada, kita menggunakan perintah...
a. CHANGE  
b. MODIFY  
c. UPDATE  
d. ALTER  

**Jawaban: c. UPDATE**

---

## 10. Tipe data `VARCHAR(50)` artinya...
a. Wajib diisi 50 karakter pas  
b. Teks maksimal 50 karakter  
c. Angka maksimal 50  
d. Teks minimal 50 karakter  

**Jawaban: b. Teks maksimal 50 karakter**
