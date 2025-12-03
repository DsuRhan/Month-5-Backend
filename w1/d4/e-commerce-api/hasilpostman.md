GET http://localhost:5000/

{
    "success": true,
    "message": "API E-Commerce – Health OK",
    "data": {
        "hari": 4,
        "status": "Server hidup!",
        "_meta": {
            "waktuProses": "0ms"
        }
    }
}

GET http://localhost:5000/api/products


{
    "success": true,
    "message": "Daftar produk",
    "data": {
        "products": [
            {
                "id": 1,
                "nama": "Laptop Gaming",
                "deskripsi": "Intel i7, RTX 3060",
                "harga": 15000000
            },
            {
                "id": 2,
                "nama": "Keyboard Mekanikal",
                "deskripsi": "Blue Switch, RGB",
                "harga": 800000
            },
            {
                "id": 3,
                "nama": "Mouse Wireless",
                "deskripsi": "Ergonomic, Silent Click",
                "harga": 300000
            }
        ],
        "_meta": {
            "waktuProses": "1ms"
        }
    }
}


GET http://localhost:5000/api/products/1

{
    "success": true,
    "message": "Produk ditemukan",
    "data": {
        "product": {
            "id": 1,
            "nama": "Laptop Gaming",
            "deskripsi": "Intel i7, RTX 3060",
            "harga": 15000000
        },
        "_meta": {
            "waktuProses": "9ms"
        }
    }
}



POST http://localhost:5000/api/products

{
    "success": true,
    "message": "Produk berhasil ditambahkan",
    "data": {
        "product": {
            "id": 4,
            "nama": "Webcam HD",
            "deskripsi": "1080p wide angle",
            "harga": 450000
        },
        "_meta": {
            "waktuProses": "7ms"
        }
    }
}

PUT http://localhost:5000/api/products/1


{
    "success": true,
    "message": "Produk berhasil diupdate",
    "data": {
        "product": {
            "id": 1,
            "nama": "Laptop Gaming Pro",
            "deskripsi": "Intel i7, RTX 3060",
            "harga": 20000000
        },
        "_meta": {
            "waktuProses": "2ms"
        }
    }
}


DELETE http://localhost:5000/api/products/1


{
    "success": true,
    "message": "Produk berhasil dihapus",
    "data": {
        "product": {
            "id": 1,
            "nama": "Laptop Gaming Pro",
            "deskripsi": "Intel i7, RTX 3060",
            "harga": 20000000
        },
        "_meta": {
            "waktuProses": "1ms"
        }
    }
}

GET http://localhost:5000/api/categories

{
    "success": true,
    "message": "Daftar kategori",
    "data": {
        "categories": [
            {
                "id": 1,
                "name": "Elektronik",
                "description": "Perangkat elektronik umum"
            },
            {
                "id": 2,
                "name": "Aksesoris",
                "description": "Aksesoris komputer dan lainnya"
            }
        ],
        "_meta": {
            "waktuProses": "1ms"
        }
    }
}

GET http://localhost:5000/api/categories/1

{
    "success": true,
    "message": "Kategori ditemukan",
    "data": {
        "category": {
            "id": 1,
            "name": "Elektronik",
            "description": "Perangkat elektronik umum"
        },
        "_meta": {
            "waktuProses": "2ms"
        }
    }
}

POST http://localhost:5000/api/categories

{
    "success": true,
    "message": "Kategori berhasil ditambahkan",
    "data": {
        "category": {
            "id": 3,
            "name": "Peralatan Rumah",
            "description": "Barang-barang rumah tangga"
        },
        "_meta": {
            "waktuProses": "2ms"
        }
    }
}


PUT http://localhost:5000/api/categories/1


{
    "success": true,
    "message": "Kategori berhasil diupdate",
    "data": {
        "category": {
            "id": 1,
            "name": "Elektronik Modern",
            "description": "Updated kategori"
        },
        "_meta": {
            "waktuProses": "2ms"
        }
    }
}



DELETE http://localhost:5000/api/categories/1


{
    "success": true,
    "message": "Kategori berhasil dihapus",
    "data": {
        "category": {
            "id": 1,
            "name": "Elektronik Modern",
            "description": "Updated kategori"
        },
        "_meta": {
            "waktuProses": "2ms"
        }
    }
}

GET http://localhost:5000/api/error-test

{
    "success": false,
    "message": "Intentional error from /api/error-test"
}

GET http://localhost:5000/api/async-test

{
    "success": true,
    "message": "Async test sukses",
    "data": {
        "_meta": {
            "waktuProses": "135ms"
        }
    }
}

GET http://localhost:5000/api/throw-validation


{
    "success": false,
    "message": "Contoh validasi error",
    "errors": [
        {
            "field": "example",
            "message": "Ini contoh"
        }
    ]
}

GET http://localhost:5000/Error-yang-gak-ada

{
    "success": false,
    "message": "Route /Error-yang-gak-ada tidak ada di API E-Commerce"
}