GET http://localhost:5000/api/products/

{
    "success": true,
    "jumlah": 5,
    "data": [
        {
            "id": 1,
            "nama": "Laptop",
            "deskripsi": "Intel i7, RTX 3060",
            "harga": 15000000
        },
        {
            "id": 2,
            "nama": "Keyboard",
            "deskripsi": "Blue Switch, RGB",
            "harga": 800000
        },
        {
            "id": 3,
            "nama": "Mouse Wireless",
            "deskripsi": "Ergonomic, Silent Click",
            "harga": 300000
        },
        {
            "id": 4,
            "nama": "Sepatu",
            "deskripsi": "Test123",
            "harga": 300000
        },
        {
            "id": 5,
            "nama": "Sepatu",
            "deskripsi": "Test",
            "harga": 30000
        }
    ]
}


GET http://localhost:5000/api/products/1

{
    "success": true,
    "data": {
        "id": 1,
        "nama": "Laptop",
        "deskripsi": "Intel i7, RTX 3060",
        "harga": 15000000
    }
}

GET http://localhost:5000/api/search

{
    "success": true,
    "filtered_result": [
        {
            "id": 1,
            "nama": "Laptop",
            "deskripsi": "Intel i7, RTX 3060",
            "harga": 15000000
        },
        {
            "id": 2,
            "nama": "Keyboard",
            "deskripsi": "Blue Switch, RGB",
            "harga": 800000
        },
        {
            "id": 3,
            "nama": "Mouse Wireless",
            "deskripsi": "Ergonomic, Silent Click",
            "harga": 300000
        },
        {
            "id": 4,
            "nama": "Sepatu",
            "deskripsi": "Test123",
            "harga": 300000
        },
        {
            "id": 5,
            "nama": "Sepatu",
            "deskripsi": "Test",
            "harga": 30000
        }
    ]
}

GET  http://localhost:5000/api/search?name=Sepatu

{
    "success": true,
    "filtered_result": [
        {
            "id": 4,
            "nama": "Sepatu",
            "deskripsi": "Test123",
            "harga": 300000
        },
        {
            "id": 5,
            "nama": "Sepatu",
            "deskripsi": "Test",
            "harga": 30000
        }
    ]
}

POST http://localhost:5000/api/products

{
    "success": true,
    "message": "Produk berhasil ditambahkan",
    "data": {
        "id": 6,
        "nama": "Obat",
        "deskripsi": "Test123",
        "harga": 50000
    }
}

PUT http://localhost:5000/api/products/6

{
    "success": true,
    "message": "Produk berhasil diupdate",
    "data": {
        "id": 6,
        "nama": "Obat",
        "deskripsi": "Test12345",
        "harga": 70000
    }
}